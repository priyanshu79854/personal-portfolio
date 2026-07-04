import { Schema, model, Document } from 'mongoose';

export interface IProfile extends Document {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  avatarUrl: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    medium?: string;
    stackoverflow?: string;
  };
  experienceYears: number;
  completedProjects: number;
  happyClients: number;
}

const ProfileSchema = new Schema<IProfile>({
  name: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  bio: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  location: { type: String, required: true },
  resumeUrl: { type: String, required: true },
  avatarUrl: { type: String, required: true },
  socialLinks: {
    github: { type: String },
    linkedin: { type: String },
    twitter: { type: String },
    medium: { type: String },
    stackoverflow: { type: String },
  },
  experienceYears: { type: Number, default: 0 },
  completedProjects: { type: Number, default: 0 },
  happyClients: { type: Number, default: 0 },
}, {
  timestamps: true,
});

export const Profile = model<IProfile>('Profile', ProfileSchema);
export default Profile;
