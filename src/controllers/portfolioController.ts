import { Request, Response, NextFunction } from 'express';
import nodemailer from 'nodemailer';
import { isDbConnected } from '../config/db.js';
import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';
import Project from '../models/Project.js';
import Contact from '../models/Contact.js';
import { mockProfile, mockSkills, mockProjects, mockContactSubmissions } from '../data/mockData.js';

/**
 * GET /api/profile
 * Retrieves profile owner's details, work history, and educational background
 */
export async function getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (isDbConnected()) {
      const dbProfile = await Profile.findOne().lean();
      if (dbProfile) {
        // Enriched with experience and education from static mock for display (if not in DB)
        res.status(200).json({
          success: true,
          data: {
            ...dbProfile,
            experience: mockProfile.experience,
            education: mockProfile.education,
          }
        });
        return;
      }
    }
    
    // Fallback to rich local mock data
    res.status(200).json({
      success: true,
      data: mockProfile,
      source: 'fallback'
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/skills
 * Retrieves categorized skills and percentage proficiencies
 */
export async function getSkills(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (isDbConnected()) {
      const dbSkills = await Skill.find().sort({ percentage: -1 }).lean();
      if (dbSkills && dbSkills.length > 0) {
        res.status(200).json({
          success: true,
          count: dbSkills.length,
          data: dbSkills
        });
        return;
      }
    }

    // Fallback to rich local mock skills
    res.status(200).json({
      success: true,
      count: mockSkills.length,
      data: mockSkills,
      source: 'fallback'
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/projects
 * Retrieves web, mobile, and AI projects, sorted by order/featured status
 */
export async function getProjects(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (isDbConnected()) {
      const dbProjects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
      if (dbProjects && dbProjects.length > 0) {
        res.status(200).json({
          success: true,
          count: dbProjects.length,
          data: dbProjects
        });
        return;
      }
    }

    // Fallback to rich local mock projects
    res.status(200).json({
      success: true,
      count: mockProjects.length,
      data: mockProjects,
      source: 'fallback'
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/contact
 * Handles new contact form submissions, stores them in MongoDB (or in-memory),
 * and triggers a Nodemailer notification email
 */
export async function submitContact(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { name, email, subject, message } = req.body;

    // Save message
    let savedMessage: any;
    const dbConnected = isDbConnected();

    if (dbConnected) {
      const newContact = new Contact({ name, email, subject, message });
      savedMessage = await newContact.save();
      console.log(`💾 Contact message saved to MongoDB with ID: ${savedMessage._id}`);
    } else {
      savedMessage = {
        _id: `mem_${Date.now()}`,
        name,
        email,
        subject,
        message,
        createdAt: new Date()
      };
      mockContactSubmissions.push(savedMessage);
      console.log('💾 Contact message saved to in-memory fallback list.');
    }

    // Setup Nodemailer configuration
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const contactEmail = process.env.CONTACT_EMAIL || 'portfolio@example.com';

    let emailSent = false;
    let emailMessage = 'Message received. Mail delivery details in logs.';

    // Check if real SMTP credentials exist
    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465, // true for 465, false for other ports
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const mailOptions = {
          from: `"${name}" <${email}>`,
          to: contactEmail,
          subject: `Portfolio Contact Form: ${subject}`,
          text: `You received a new message from your portfolio website:\n\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n` +
                `Subject: ${subject}\n\n` +
                `Message:\n${message}\n\n` +
                `---\nSaved Database Status: ${dbConnected ? 'MongoDB Cloud' : 'In-Memory Fallback'}`,
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #ddd; border-radius: 8px;">
              <h2 style="color: #4F46E5; border-bottom: 2px solid #F3F4F6; padding-bottom: 10px;">New Contact Message Received</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Subject:</strong> ${subject}</p>
              <div style="background-color: #F9FAFB; padding: 15px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #4F46E5;">
                <p style="margin: 0; white-space: pre-wrap; font-style: italic;">${message}</p>
              </div>
              <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 20px 0;" />
              <p style="font-size: 12px; color: #9CA3AF; margin-bottom: 0;">
                Database Storage: <strong>${dbConnected ? 'MongoDB Active' : 'In-Memory Fallback'}</strong>
              </p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
        emailMessage = 'Your message has been sent successfully! I will get back to you shortly.';
        console.log(`✉️ Email notification sent successfully to ${contactEmail}`);
      } catch (mailError: any) {
        console.error('⚠️ Nodemailer delivery error:', mailError.message);
        emailMessage = 'Your message was saved successfully, but the email notification encountered a delivery issue.';
      }
    } else {
      // Credentials not set - log email contents for developer review
      console.log('\n--- ✉️ DEV MAIL LOG ---');
      console.log(`From: "${name}" <${email}>`);
      console.log(`To: ${contactEmail}`);
      console.log(`Subject: Portfolio Contact Form: ${subject}`);
      console.log(`Message:\n${message}`);
      console.log('-----------------------\n');
      console.info('ℹ️ To send actual emails, configure your SMTP credentials in .env.');
      emailMessage = 'Your message was saved successfully! (Email logged to console since SMTP is unconfigured).';
    }

    res.status(201).json({
      success: true,
      message: emailMessage,
      data: {
        id: savedMessage._id,
        emailSent,
        timestamp: savedMessage.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
}
