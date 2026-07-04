# 🚀 Senior Full Stack Personal Portfolio Website

A highly responsive, modern, full-stack personal portfolio website designed for software engineers and digital creators. Built with a robust **Node.js & Express.js** backend, **MongoDB & Mongoose** data structures, an automated database seeder, **Nodemailer** notification relaying, and a highly polished **HTML5, CSS3, & Vanilla JavaScript** frontend.

---

## 🎨 Design Philosophy & Features

- **Modern Dark UI**: Features glassmorphic cards, gradient typography headers, pulsing background glow filters, and customized linear scroll feedback.
- **Dynamic Projects Showcase**: Fetches personal and commercial projects from the backend REST APIs, complete with responsive interactive category filter tabs (Web, Mobile, AI/Analytics).
- **Competency Catalog (Skills)**: Renders dynamic proficiency indicator bars loaded from the REST API, filterable by categories (Frontend, Backend, DevOps, Tools).
- **Responsive Mobile-First Architecture**: Features a fluid sliding navigation drawer for mobile and tablet touch viewports (44px target touch friendly).
- **AJAX Contact Pipeline**: Robust client-side validation paired with custom status notification alerts (success/fail). Disables buttons and shows spinner animations during transmission.
- **Resilient Fallback Mode**: If cloud MongoDB credentials are missing or connection times out, the application gracefully switches to local in-memory fallback datasets. This keeps the portfolio fully interactive and functioning "out of the box"!

---

## 📂 Project Architecture (MVC Pattern)

```text
├── /.env.example             # Blueprint of required environment settings
├── /package.json             # App configurations, dependencies, and bundle scripts
├── /server.ts                # Main server entry point (initializes DB & starts listening)
├── /tsconfig.json            # TypeScript build rules
├── /public                   # Pure Frontend Static Layer (V)
│   ├── /index.html           # Core HTML5 layout with CDNs for Google Fonts & Lucide icons
│   ├── /css
│   │   └── style.css         # Custom modern stylesheets (Glassmorphic styles & animations)
│   └── /js
│       └── main.js           # Vanilla JS client logic (API fetching, rendering, validation)
└── /src                      # Backend Application Layer (M & C)
    ├── /app.ts               # Express configuration, body parsers, & static routes setup
    ├── /config
    │   ├── db.ts             # Resilient Mongoose connection system
    │   └── seeder.ts         # Automated DB seeder (runs once when DB is first connected)
    ├── /controllers
    │   └── portfolioController.ts # Logic handlers for API queries & email dispatchers
    ├── /data
    │   └── mockData.ts       # Rich default portfolios used for fallback and DB seeding
    ├── /middleware
    │   ├── errorHandler.ts   # Global exception capturing returning clean JSON APIs
    │   └── validation.ts     # Input validation checks for contact requests
    ├── /models
    │   ├── Contact.ts        # Mongoose schema for received visitor inquiries
    │   ├── Profile.ts        # Mongoose schema for the biography, experience, and stats
    │   ├── Project.ts        # Mongoose schema for showcased applications
    │   └── Skill.ts          # Mongoose schema for competency entries
    └── /routes
        └── portfolioRoutes.ts # Mapping of dynamic API routes
```

---

## 🔌 API Endpoints (REST Architecture)

The backend provides several key REST API endpoints used to populate the front-end layout dynamically:

| Method | Endpoint | Description | Validation / Payload |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/profile` | Fetches name, bio, phone, location, education, and career experience. | None |
| **GET** | `/api/skills` | Fetches categorized technical competency entries with percentage ratings. | None |
| **GET** | `/api/projects` | Fetches personal engineering and AI projects catalog. | None |
| **POST** | `/api/contact` | Submits contact inquiries, saving them to DB & triggering Nodemailer notifications. | JSON: `{ name, email, subject, message }` |

---

## 🛠️ Installation & Setup Guide

### 1. Configure the Environment Variables
Duplicate the blueprint file `.env.example` as a new file named `.env`:
```bash
cp .env.example .env
```
Open `.env` and configure your credentials:
```env
# MongoDB Connection String (Mongoose)
MONGODB_URI="mongodb+srv://<username>:<password>@cluster.mongodb.net/portfolio?retryWrites=true&w=majority"

# Nodemailer SMTP Relay Configuration
SMTP_HOST="smtp.mailtrap.io"      # e.g., smtp.gmail.com, smtp.mailtrap.io
SMTP_PORT="2525"                  # e.g., 2525, 465 (SSL), 587 (TLS)
SMTP_USER="your-smtp-user-id"
SMTP_PASS="your-smtp-password"
CONTACT_EMAIL="your-receiver-email@example.com"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
Starts the Express server with file-watching via `tsx`:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the application.

---

## 📦 Production Bundling & Execution

The production build pipeline compiles our TypeScript backend server using `esbuild` to produce a highly efficient, single, self-contained CommonJS output:

### 1. Compile and Bundle
```bash
npm run build
```
This produces `dist/server.cjs` alongside compiled sourcemaps.

### 2. Launch Production Server
```bash
npm start
```
The server will boot from `dist/server.cjs` and serve the `/public` static folder instantly on Port `3000` with near-zero latency.

---

## 🛡️ Validation & Resilience Patterns

1. **Dual Validation Boundaries**:
   - *Client-side*: Real-time UI alerts, field checks, pattern regexes, and active visual highlights.
   - *Backend-side*: `validateContactForm` middleware scans request bodies, sanitizes input parameters, and returns detailed error lists.
2. **Graceful Failover System**: If your database connection fails (or you run locally without `.env` credentials), the controllers automatically serve clean fallback state arrays, and write email message structures safely to your runtime console logs.
3. **Automated Seeding System**: When MongoDB first establishes connection, the seeding pipeline evaluates if database collections are empty, and automatically populates records with the mock database catalog so you don't have to populate database tables manually.
