# R&C Infra Engineers

A full-stack web platform for **R&C Infra Engineers**, consisting of a public-facing website, an administration panel, and a centralized backend API.

The platform is designed to manage website content and administrative operations while providing visitors with information about the company's services, projects, team, and other activities.

![R&C](screenshot/1.png)
![R&C](screenshot/2.png)
![R&C](screenshot/3.png)
![R&C](screenshot/4.png)
![R&C](screenshot/5.png)
![R&C](screenshot/6.png)

![R&C](screenshot/7.png)
![R&C](screenshot/8.png)
![R&C](screenshot/9.png)
![R&C](screenshot/10.png)
![R&C](screenshot/11.png)
![R&C](screenshot/12.png)

![R&C](screenshot/13.png)
![R&C](screenshot/14.png)
![R&C](screenshot/15.png)
![R&C](screenshot/16.png)
![R&C](screenshot/17.png)
![R&C](screenshot/18.png)

![R&C](screenshot/19.png)
![R&C](screenshot/20.png)
![R&C](screenshot/21.png)
![R&C](screenshot/22.png)
![R&C](screenshot/23.png)
![R&C](screenshot/24.png)


![R&C](screenshot/25.png)
![R&C](screenshot/26.png)
![R&C](screenshot/27.png)
![R&C](screenshot/28.png)
![R&C](screenshot/29.png)
![R&C](screenshot/30.png)

![R&C](screenshot/31.png)
![R&C](screenshot/32.png)
![R&C](screenshot/33.png)
![R&C](screenshot/34.png)

---

## Project Overview

This repository contains three main applications:

| Application | Technology | Purpose |
|---|---|---|
| Admin Panel | React, Vite | Website and content administration |
| Public Website | React, Vite | Company website for visitors |
| Backend API | Node.js, Express.js | API, authentication, database and business logic |

All three applications work together through a centralized backend API.

## Features

### 1. Admin Panel

The Admin Panel provides an administrative interface for managing website content and operations.

Current and planned modules include:

- Admin authentication
- Dashboard and analytics
- Page management
- Blog post management
- Category management
- Tag management
- Comment management
- Subscriber management
- Job management
- Job application management
- Admin profile and password management

### 2. Public Website

The Public Website provides visitors with information about R&C Infra Engineers.

Website sections include:

- Home
- About Us
- Services
- Projects
- Our Team
- Blog
- Careers
- Contact
- Gallery
- Terms & Conditions
- Privacy Policy
- Custom 404 Not Found page

Additional features:

- Responsive page layouts
- Project and service showcases
- Image gallery with preview navigation
- Contact enquiry interface
- Content loaded from the backend where configured

### 3. Backend API

The backend powers both the Admin Panel and Public Website.

Backend responsibilities include:

- REST API development
- Admin authentication and authorization
- MongoDB database integration
- Website content management
- Dashboard overview and analytics
- Image upload and media management
- Request validation
- Error handling and API security

---

## Technology Stack

### Frontend — Admin Panel

- React
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- Zustand
- Axios
- Lucide React

### Frontend — Public Website

- React
- Vite
- Tailwind CSS v4
- React Router DOM
- Axios
- Zustand
- React Icons
- React Toastify
- Sass

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- Zod Validation
- Multer
- Cloudinary
- Helmet
- CORS
- express-rate-limit

---

## Repository Structure

The repository is organized into three separate applications.

```text
randcinfraengineers/
│
├── admin-frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── website-frontend/
│   ├── public/
│   │   ├── images/
│   │   └── screenshot/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

*Note: This is a reference structure. Update directory names and subfolders to match the actual repository.*

---

## Requirements

Before running the project, make sure you have installed:

- Node.js (LTS recommended)
- npm
- MongoDB Atlas account
- Cloudinary account for cloud media storage

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd randcinfraengineers
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend root directory.

Configure the environment variables according to the backend's `.env.example` file.

Example configuration:

```env
PORT=8000
NODE_ENV=development

MONGODB_URI=your_mongodb_atlas_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=your_access_token_expiry

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Replace all example values with your actual configuration.

Start the backend:

```bash
npm run dev
```

The API server will run on the configured port.

Example local API URL:

```text
http://localhost:8000/api
```

### 3. Admin Panel Setup

Open a new terminal:

```bash
cd admin-frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite.

### 4. Public Website Setup

Open another terminal:

```bash
cd website-frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite.

---

## API Overview

The backend provides API endpoints for the Admin Panel and Public Website.

Examples of API resources include:

| Resource | Purpose |
|---|---|
| Auth | Admin authentication |
| Dashboard | Dashboard overview and analytics |
| Pages | Website page management |
| Posts | Blog post management |
| Categories | Post categories |
| Tags | Post tags |
| Comments | Comment management |
| Subscribers | Subscriber management |
| Jobs | Career and job management |
| Applications | Job application management |
| Uploads | Image and media uploads |

Example dashboard endpoint:

```http
GET /api/dashboard/overview
```

Protected endpoints require valid authentication.

*Refer to the backend route files for the complete API endpoint list and request formats.*

---

## Development

Run each application in a separate terminal:

| Application | Command | Purpose |
|---|---|---|
| Backend | `npm run dev` | Start API server |
| Admin Panel | `npm run dev` | Start Admin frontend |
| Public Website | `npm run dev` | Start Public frontend |

For production builds, run:

```bash
npm run build
```

Run this command inside the respective frontend application directory.

---

## Environment Variables & Security

- Never commit `.env` files.
- Never expose database credentials or JWT secrets.
- Never expose Cloudinary API secrets in frontend applications.
- Use environment-specific configuration for development and production.
- Keep `.env.example` files updated without including real credentials.
- Configure CORS with the actual frontend origins before deployment.

---

## Deployment

The three applications can be deployed independently:

- **Admin Panel:** Static frontend hosting
- **Public Website:** Static frontend hosting
- **Backend API:** Node.js-compatible hosting
- **Database:** MongoDB Atlas
- **Media Storage:** Cloudinary

Configure production API URLs and environment variables before deployment.

---

## Contributing

Contributions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the affected application.
5. Commit your changes.
6. Open a Pull Request.

---

## License

All rights reserved by R&C Infra Engineers unless a separate license is provided in this repository.

---

**Developed for R&C Infra Engineers By Che Subhro**




