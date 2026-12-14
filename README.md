# Prince Gound — Full-Stack Developer Portfolio

\<p align="center">
&#x20; \<strong>Full-Stack Developer | IT Engineering Student\</strong>
&#x20; \<br />
&#x20; Building practical software solutions through modern web technologies.
&#x20; \<br />\<br />
&#x20; \<a href="[https://portfolio-dun-rho-2buhpe6319.vercel.app/](https://portfolio-dun-rho-2buhpe6319.vercel.app/)">Live Portfolio\</a> •
&#x20; \<a href="[https://github.com/GoundPrincek](https://github.com/GoundPrincek)">GitHub\</a> •
&#x20; \<a href="[https://github.com/GoundPrincek/Portfolio](https://github.com/GoundPrincek/Portfolio)">Source Code\</a>
\</p>

---

## Overview

A full-stack personal portfolio designed to showcase my development journey, technical skills, projects, education, and professional milestones.

The application combines a responsive React frontend with a RESTful backend, PostgreSQL database, and a protected content management system (CMS).

It is designed to be more than a static portfolio. The platform supports dynamic content management, GitHub repository integration, contact message collection, and scalable backend architecture.

## Live Application

**Website:** [https://portfolio-dun-rho-2buhpe6319.vercel.app/](https://portfolio-dun-rho-2buhpe6319.vercel.app/)

**GitHub Repository:** [https://github.com/GoundPrincek/Portfolio](https://github.com/GoundPrincek/Portfolio)

> The existing public deployment may continue to use its current frontend configuration until the new backend and PostgreSQL database are deployed and connected.

## Key Features

### Public Portfolio

- Modern, responsive portfolio interface.
- Dedicated sections for introduction, skills, projects, education, and experience.
- Detailed project case studies.
- Professional achievements and development milestones.
- Selected public GitHub repository integration.
- Dedicated resume page with print-to-PDF support.
- Contact form for professional inquiries.
- API-driven content with local data fallback.

### Admin Dashboard (CMS)

A protected administration panel for managing portfolio content without manually modifying frontend code.

- Secure admin authentication.
- Project creation, editing, and deletion.
- Skills and technology management.
- Experience and education management.
- Achievement and milestone management.
- Contact message management and status updates.
- Dashboard overview with content and message statistics.

### GitHub Integration

- Fetches public GitHub profile information.
- Retrieves selected public repositories.
- Displays repository information dynamically.
- Five-minute response caching to reduce unnecessary API requests.
- Optional GitHub personal access token for improved API rate limits.

### Backend and Security

- RESTful API architecture.
- Request validation using Zod.
- Secure HTTP headers using Helmet.
- Credentialed CORS configuration.
- API rate limiting.
- Hashed administrator passwords.
- Short-lived signed authentication cookies.
- HttpOnly cookies to protect authentication tokens.
- No public registration endpoint.

### Developer Experience

- Prisma ORM and database migrations.
- API documentation through Swagger UI.
- Automated backend tests.
- ESLint code quality checks.
- GitHub Actions CI workflow.
- Environment-based configuration.
- Production build support.

---

## Technology Stack

| Layer             | Technologies                             |
| ----------------- | ---------------------------------------- |
| Frontend          | React, Vite, JavaScript                  |
| Routing           | React Router                             |
| Styling           | Tailwind CSS                             |
| Animations        | Framer Motion                            |
| Backend           | Node.js, Express.js                      |
| Validation        | Zod                                      |
| Database          | PostgreSQL                               |
| ORM               | Prisma                                   |
| Authentication    | Signed cookies, password hashing         |
| Security          | Helmet, CORS, Rate Limiting              |
| API Documentation | OpenAPI, Swagger UI                      |
| Version Control   | Git, GitHub                              |
| Deployment        | Vercel (frontend-ready), Node.js hosting |
| CI/CD             | GitHub Actions                           |

## System Architecture

The application follows a client-server architecture with a clear separation between presentation, business logic, and data persistence.

```text
                  USER
                    |
                    v
          REACT + VITE FRONTEND
                    |
             REST API / JSON
                    |
                    v
             EXPRESS SERVER
                    |
        +-----------+-----------+
        |           |           |
        v           v           v
    ROUTES     MIDDLEWARE    SERVICES
        |           |           |
        |      Authentication   |
        |      Validation       |
        |      Rate Limiting    |
        |           |           |
        +-----------+-----------+
                    |
                    v
                PRISMA ORM
                    |
                    v
              POSTGRESQL
```

External integration:

```text
React Frontend
      |
      v
Express API
      |
      v
GitHub REST API
      |
      v
Public Profile & Repositories
```

## Project Structure

```text
Portfolio/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── data/
│   │   └── assets/
│   └── package.json
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   └── seed/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── config/
│   ├── tests/
│   └── package.json
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
└── README.md
```

## API Documentation

The backend exposes RESTful endpoints for portfolio content, authentication, GitHub integration, and contact management.

### Public Endpoints

| Method | Endpoint              | Description                    |
| ------ | --------------------- | ------------------------------ |
| GET    | `/api/health`         | API and database health        |
| GET    | `/api/projects`       | Retrieve all projects          |
| GET    | `/api/projects/:slug` | Retrieve project details       |
| GET    | `/api/skills`         | Retrieve technical skills      |
| GET    | `/api/experience`     | Retrieve experience            |
| GET    | `/api/education`      | Retrieve education             |
| GET    | `/api/achievements`   | Retrieve achievements          |
| POST   | `/api/contact`        | Submit contact message         |
| GET    | `/api/github/profile` | Retrieve GitHub profile        |
| GET    | `/api/github/repos`   | Retrieve selected repositories |

### Authentication Endpoints

| Method | Endpoint           | Description                 |
| ------ | ------------------ | --------------------------- |
| POST   | `/api/auth/login`  | Administrator login         |
| POST   | `/api/auth/logout` | Administrator logout        |
| GET    | `/api/auth/me`     | Check authentication status |

### Admin Endpoints

| Method | Endpoint                  | Description                   |
| ------ | ------------------------- | ----------------------------- |
| POST   | `/api/{resource}`         | Create content                |
| PUT    | `/api/{resource}/:id`     | Update content                |
| DELETE | `/api/{resource}/:id`     | Delete content                |
| GET    | `/api/admin/messages`     | Retrieve contact messages     |
| PATCH  | `/api/admin/messages/:id` | Update message status         |
| GET    | `/api/admin/overview`     | Retrieve dashboard statistics |

Supported content resources: `projects`, `skills`, `experience`, `education`, and `achievements`.

**Interactive API Documentation:** `/api/docs`

All content-management endpoints require administrator authentication.

## Database

PostgreSQL is used for persistent application data, with Prisma providing database access and schema management.

The database supports:

- Portfolio projects and case studies.
- Technical skills and categories.
- Education records.
- Professional experience.
- Achievements and milestones.
- Contact messages.
- Administrator accounts.

Prisma migrations provide a version-controlled approach to database schema changes.

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js 20.19+ or 22.12+
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/GoundPrincek/Portfolio.git

cd Portfolio
```

### 2. Configure Backend Environment

Create `backend/.env` using `backend/.env.example`.

```env
DATABASE_URL="postgresql://username:password@localhost:5432/portfolio"

PORT=3000

CLIENT_URL="http://localhost:5173"

JWT_SECRET="your_random_secret_at_least_32_characters"

GITHUB_USERNAME="GoundPrincek"

GITHUB_TOKEN=""
```

Use your own PostgreSQL credentials and a securely generated JWT secret.

### 3. Install Dependencies

```bash
npm ci --prefix backend

npm ci --prefix frontend
```

### 4. Generate Prisma Client

```bash
npm --prefix backend run db:generate
```

### 5. Apply Database Migrations

```bash
npm --prefix backend run db:migrate:dev -- --name init
```

### 6. Seed Portfolio Data

```bash
npm --prefix backend run db:seed
```

### 7. Create Administrator Account

Temporarily configure the following variables in `backend/.env`:

```env
ADMIN_NAME="Prince Gound"
ADMIN_EMAIL="your-email@example.com"
ADMIN_PASSWORD="your-strong-password"
```

Run:

```bash
npm --prefix backend run admin:create
```

Remove the temporary administrator password from the environment file after account creation.

### 8. Start Development Servers

Start the backend:

```bash
npm run dev:backend
```

Start the frontend in another terminal:

```bash
npm run dev:frontend
```

### 9. Access the Application

| Service           | URL                                                                    |
| ----------------- | ---------------------------------------------------------------------- |
| Portfolio         | [http://localhost:5173](http://localhost:5173)                         |
| Admin Login       | [http://localhost:5173/admin/login](http://localhost:5173/admin/login) |
| Backend API       | [http://localhost:3000](http://localhost:3000)                         |
| API Documentation | [http://localhost:3000/api/docs](http://localhost:3000/api/docs)       |
| Health Check      | [http://localhost:3000/api/health](http://localhost:3000/api/health)   |

---

## Environment Variables

| Variable          | Description                     |
| ----------------- | ------------------------------- |
| `DATABASE_URL`    | PostgreSQL database connection  |
| `PORT`            | Backend server port             |
| `CLIENT_URL`      | Allowed frontend origin(s)      |
| `JWT_SECRET`      | Authentication signing secret   |
| `GITHUB_USERNAME` | GitHub account username         |
| `GITHUB_TOKEN`    | Optional GitHub API token       |
| `ADMIN_NAME`      | One-time administrator creation |
| `ADMIN_EMAIL`     | One-time administrator creation |
| `ADMIN_PASSWORD`  | One-time administrator creation |
| `VITE_API_URL`    | Frontend API base URL           |

**Security:** Never commit `.env` files, database credentials, administrator passwords, or private API tokens. Only commit `.env.example` files containing placeholder values.

## Testing and Code Quality

Run backend tests:

```bash
npm --prefix backend test
```

Backend lint:

```bash
npm --prefix backend run lint
```

Frontend lint:

```bash
npm --prefix frontend run lint
```

Frontend production build:

```bash
npm --prefix frontend run build
```

Generate Prisma client:

```bash
npm --prefix backend run db:generate
```

Apply production migrations:

```bash
npm --prefix backend run db:migrate
```

GitHub Actions automatically runs the configured installation, validation, testing, linting, and build checks on pushes and pull requests.

## Deployment

The application is structured to support separate frontend, backend, and database deployments.

### Frontend — Vercel

1. Import the GitHub repository into Vercel.
2. Configure the frontend project using the `frontend` directory.
3. Set `VITE_API_URL` to the production API URL ending in `/api`.
4. Deploy the application.

### Backend — Node.js Hosting

1. Deploy the `backend` directory to a Node.js-compatible hosting provider.
2. Configure production environment variables.
3. Generate the Prisma client.
4. Apply committed migrations.
5. Start the application using:

```bash
npm start
```

### Database — PostgreSQL

1. Provision a PostgreSQL database.
2. Configure `DATABASE_URL` in the backend hosting environment.
3. Run production migrations.
4. Seed the initial portfolio content.
5. Create the administrator account securely.

Use HTTPS and configure production cookie security and CORS settings appropriately.

**Deployment note:** The repository contains deployment-ready application configuration, but a production API and PostgreSQL instance must be provisioned separately before the complete API-backed CMS becomes operational.

## Contact Form Configuration

The contact form stores submitted messages in the PostgreSQL database for administrator review.

Email notifications are not currently configured.

For a frontend-only deployment without the backend, an external form service such as Formspree can be configured through `VITE_FORM_ENDPOINT`.

Before deployment, update the contact information in:

```text
frontend/src/data/contact.js
```

Add your actual email, phone number, and resume information.

## Future Improvements

Potential improvements for future releases:

- Email notifications for new contact submissions.
- Rich project media and image gallery management.
- Advanced analytics for portfolio visits.
- Improved CMS content filtering and search.
- Automated deployment workflows.
- Additional authentication protections and audit logging.

## About Me

I'm **Prince Gound**, an IT Engineering student and aspiring Full-Stack Developer interested in building scalable applications and solving real-world problems through software.

My current areas of focus include:

- Full-Stack Web Development
- Backend Engineering and REST API Design
- Database Design and Management
- System Architecture
- Problem Solving and Data Structures
- Cloud Deployment and CI/CD

I enjoy learning by building practical projects, experimenting with modern technologies, and continuously improving my engineering skills.

## Connect

\<p align="center">   \<a href="[https://github.com/GoundPrincek](https://github.com/GoundPrincek)">GitHub\</a> •   \<a href="[https://www.linkedin.com/in/goundprincek/](https://www.linkedin.com/in/goundprincek/)">LinkedIn\</a> •   \<a href="[https://portfolio-dun-rho-2buhpe6319.vercel.app/](https://portfolio-dun-rho-2buhpe6319.vercel.app/)">Portfolio\</a> \</p>

---

\<p align="center">
&#x20; \<strong>Prince Gound\</strong>
&#x20; \<br />
&#x20; Building. Learning. Improving.
\</p>
