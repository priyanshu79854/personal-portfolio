import { Schema, model, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  image: string; // URL or static path to image
  technologies: string[];
  demoUrl: string;
  githubUrl: string;
  category: 'web' | 'mobile' | 'ai' | 'other';
  featured: boolean;
  order: number;
}

const ProjectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  technologies: { type: [String], required: true },
  demoUrl: { type: String, default: '#' },
  githubUrl: { type: String, default: '#' },
  category: { 
    type: String, 
    required: true, 
    enum: ['web', 'mobile', 'ai', 'other'],
    default: 'web'
  },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, {
  timestamps: true,
});

export const Project = model<IProject>('Project', ProjectSchema);
export default Project;
