# LearnHub – Student Learning Platform

LearnHub is a full-stack student learning platform designed to make online learning more organized and accessible. It allows students to explore courses, enroll in learning content, track their progress, and share feedback through course ratings and reviews.

## Features

- **Course Browsing:** Explore available courses and view course details.
- **User Authentication:** Register and log in securely.
- **Course Enrollment:** Enroll in courses and manage enrolled content.
- **Learning Progress:** Progress updates automatically when a video is 90% watched.
- **Course Reviews:** Submit ratings and feedback for courses.
- **Course Management:** Admins can add, edit and delete courses, with image upload and YouTube video or playlist links.
- **Admin Dashboard:** View platform statistics and weekly enrollment trends in a chart, manage users and read contact messages.

## Tech Stack

- **Frontend:** React, React Router, Vite, CSS
- **Backend:** Node.js, Express.js, REST API
- **Database:** MongoDB, Mongoose
- **Authentication:** express-session, connect-mongo, bcryptjs
- **Validation and Uploads:** Joi, Multer
- **Other Tools:** Git, GitHub

## Getting Started

You need Node.js 20 or later and MongoDB (local or MongoDB Atlas).

```bash
git clone https://github.com/Akshat0731/LearnHub-Student-Learning-Platform.git
cd LearnHub-Student-Learning-Platform/LearnHub
cp .env.example .env    # Windows: copy .env.example .env
npm run setup           # installs server and client packages
npm run init-db         # optional sample data (deletes existing data)
npm run build           # builds the React app
npm start               # http://localhost:3000
```

Set `MONGO_URI` and `SESSION_SECRET` in `.env`.

For development, run `npm run dev` (API) and `npm run client` (React, http://localhost:5173) in two terminals. Run `npm test` for the tests.

The sample data includes an admin (`admin@learnhub.com` / `admin12345`) and a student (`aarav@learnhub.com` / `student123`). Change these before deploying.

## Application Routes

| Page | Description | Access |
|---|---|---|
| `/` | Home page | Public |
| `/register`, `/login` | Create an account or log in | Public |
| `/courses` | Available courses | Public |
| `/courses/:id` | Course details, video and reviews | Public |
| `/contact` | Contact form | Public |
| `/courses/:id/feedback` | Submit a rating and review | Logged in |
| `/student/dashboard` | Enrolled courses and progress | Logged in |
| `/admin/dashboard` | Statistics and admin controls | Admin |
| `/admin/courses`, `/admin/users`, `/admin/contacts` | Manage courses, users and messages | Admin |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login`, `/api/auth/logout` | Authentication |
| GET | `/api/auth/session` | Current user |
| GET | `/api/courses`, `/api/courses/:id` | Courses |
| POST | `/api/enrollments` | Enroll in a course |
| GET | `/api/enrollments/me`, `/api/enrollments/:id` | Enrollments and progress |
| POST | `/api/enrollments/:id/progress` | Save video progress |
| GET, POST | `/api/feedback` | Read or submit reviews |
| POST | `/api/contact` | Send a message |
| GET | `/api/admin/stats`, `/api/admin/users`, `/api/admin/contacts` | Admin data |
| GET, POST | `/api/admin/courses` | List or add courses |
| PUT, DELETE | `/api/admin/courses/:id` | Edit or delete a course |
| DELETE | `/api/admin/users/:id` | Delete a user |

## Database Models

- **User:** Stores user account and authentication-related information.
- **Course:** Stores course details and learning content.
- **Enrollment:** Connects users with their enrolled courses and tracks learning progress.
- **Feedback:** Stores course ratings and reviews.
- **Contact:** Stores messages sent through the contact form.

## Key Highlights

- Full-stack web application with a React frontend and REST API.
- MongoDB-based data persistence using Mongoose.
- Session-based authentication and role-based protected routes.
- Automatic progress tracking with the YouTube IFrame Player API.
- Interactive analytics for monitoring learning activity.

## Author

**Akshat Chauhan**

- GitHub: [Akshat0731](https://github.com/Akshat0731)
- Project Repository: [LearnHub – Student Learning Platform](https://github.com/Akshat0731/LearnHub-Student-Learning-Platform)
