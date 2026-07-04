import { Router } from 'express';
import { getProfile, getSkills, getProjects, submitContact } from '../controllers/portfolioController.js';
import { validateContactForm } from '../middleware/validation.js';

const router = Router();

// Retrieve profile owner details
router.get('/profile', getProfile);

// Retrieve skill sets list
router.get('/skills', getSkills);

// Retrieve projects list
router.get('/projects', getProjects);

// Submit contact inquiries with validation
router.post('/contact', validateContactForm, submitContact);

export default router;
