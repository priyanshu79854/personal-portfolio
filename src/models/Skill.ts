import { Schema, model, Document } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  percentage: number;
  category: 'frontend' | 'backend' | 'devops' | 'tools' | 'other';
  icon: string; // Lucide icon name, e.g., 'Code', 'Database', 'Cpu'
}

const SkillSchema = new Schema<ISkill>({
  name: { type: String, required: true },
  percentage: { type: Number, required: true, min: 0, max: 100 },
  category: { 
    type: String, 
    required: true, 
    enum: ['frontend', 'backend', 'devops', 'tools', 'other'],
    default: 'frontend'
  },
  icon: { type: String, required: true },
}, {
  timestamps: true,
});

export const Skill = model<ISkill>('Skill', SkillSchema);
export default Skill;
