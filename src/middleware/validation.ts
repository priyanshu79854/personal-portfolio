import { Request, Response, NextFunction } from 'express';

/**
 * Validates the contact form inputs (name, email, subject, message)
 */
export function validateContactForm(req: Request, res: Response, next: NextFunction): void {
  const { name, email, subject, message } = req.body;
  const errors: { field: string; message: string }[] = [];

  // Name check
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Name is required and must be at least 2 characters.' });
  }

  // Email check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
    errors.push({ field: 'email', message: 'Please provide a valid email address.' });
  }

  // Subject check
  if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
    errors.push({ field: 'subject', message: 'Subject is required and must be at least 3 characters.' });
  }

  // Message check
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    errors.push({ field: 'message', message: 'Message is required and must be at least 10 characters long.' });
  }

  if (errors.length > 0) {
    res.status(400).json({
      success: false,
      message: 'Validation failed. Please correct the highlighted errors.',
      errors
    });
    return;
  }

  // Sanitize the inputs
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.subject = subject.trim();
  req.body.message = message.trim();

  next();
}
