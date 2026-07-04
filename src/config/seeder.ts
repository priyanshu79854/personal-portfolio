import { isDbConnected } from './db.js';
import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';
import Project from '../models/Project.js';
import { mockProfile, mockSkills, mockProjects } from '../data/mockData.js';

/**
 * Automatically seeds default portfolio data into MongoDB if connected and collections are empty
 */
export async function seedDatabase(): Promise<void> {
  if (!isDbConnected()) {
    return;
  }

  try {
    // 1. Seed Profile
    const profileCount = await Profile.countDocuments();
    if (profileCount === 0) {
      console.log('🌱 Database seeding: Creating default profile...');
      const profileData = {
        name: mockProfile.name,
        title: mockProfile.title,
        subtitle: mockProfile.subtitle,
        bio: mockProfile.bio,
        email: mockProfile.email,
        phone: mockProfile.phone,
        location: mockProfile.location,
        resumeUrl: mockProfile.resumeUrl,
        avatarUrl: mockProfile.avatarUrl,
        socialLinks: mockProfile.socialLinks,
        experienceYears: mockProfile.experienceYears,
        completedProjects: mockProfile.completedProjects,
        happyClients: mockProfile.happyClients,
      };
      await Profile.create(profileData);
      console.log('🌱 Database seeding: Profile seeded successfully!');
    }

    // 2. Seed Skills
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      console.log('🌱 Database seeding: Creating default skills...');
      await Skill.insertMany(mockSkills);
      console.log(`🌱 Database seeding: ${mockSkills.length} skills seeded successfully!`);
    }

    // 3. Seed Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      console.log('🌱 Database seeding: Creating default projects...');
      await Project.insertMany(mockProjects);
      console.log(`🌱 Database seeding: ${mockProjects.length} projects seeded successfully!`);
    }

    console.log('✅ Database check completed. Dynamic seeding complete.');
  } catch (error: any) {
    console.error('❌ Database seeding error:', error.message);
  }
}
export default seedDatabase;
