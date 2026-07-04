import express from 'express';
import path from 'path';
import portfolioRoutes from './routes/portfolioRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log requests in dev mode
app.use((req, res, next) => {
  console.log(`📡 [API REQUEST] ${req.method} ${req.url}`);
  next();
});

// Serve frontend static files from the public folder
const publicPath = path.join(process.cwd(), 'public');
app.use(express.static(publicPath));

// Mount Portfolio REST APIs on /api
app.use('/api', portfolioRoutes);

// Custom static routing to serve the main HTML file for root and deep links
app.get('/', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Dynamic Resume endpoint (can serve a generated PDF or text)
app.get('/assets/resume.pdf', (req, res) => {
  // We can redirect to a mock PDF or send a friendly text file if file not found
  res.status(200).setHeader('Content-Type', 'application/pdf');
  res.send(Buffer.from('%PDF-1.4 ... (Mock Resume Data) ... Please configure your real resume.'));
});

// Catch-all route to serve index.html for SPA-like experiences
app.get('*', (req, res, next) => {
  // If it looks like an API call or static file, don't serve index.html
  if (req.url.startsWith('/api') || req.url.includes('.')) {
    res.status(404).json({ success: false, message: 'Resource not found' });
    return;
  }
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Attach global error handler
app.use(errorHandler);

export default app;
