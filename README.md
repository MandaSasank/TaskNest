# TaskNest – Smart Task & Assignment Management Platform

A full-stack task and assignment management platform built using the MERN stack. TaskNest helps users organize academic tasks, manage subjects and notes, track deadlines, and improve productivity through an intuitive dashboard.

## 1. Features and Functionality

- **User Authentication:** Secure registration and login using JWT authentication and password hashing.
- **Dashboard:** Overview of tasks, pending work, completed tasks, and upcoming deadlines.
- **Task Management:** Create, view, update, delete, search, filter, and organize tasks.
- **Subject Management:** Add, edit, and manage academic subjects.
- **Notes Management:** Create, edit, pin, and delete notes.
- **Calendar:** View tasks according to their due dates.
- **Analytics:** Track task completion and productivity statistics.
- **Focus Timer:** Pomodoro-style focus and break sessions.
- **Notifications:** View upcoming and overdue task reminders.
- **Profile Management:** View and update profile information.
- **Settings:** Customize application theme and interface size.

## 2. Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcryptjs

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- CodeZero AI IDE

## 3. Application Architecture

TaskNest follows a client-server architecture.

```text
                 TASKNEST
                    |
          React Frontend (Client)
                    |
              Axios / HTTP
                    |
          Express.js Backend
                    |
              REST APIs
                    |
             Mongoose ODM
                    |
             MongoDB Atlas
```

The frontend communicates with the backend through REST APIs. The backend handles authentication, business logic, and database operations using MongoDB.

## 4. Project Structure

```text
TaskNest/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
└── .gitignore
```

## 5. Setup and Installation

**Prerequisites**
- Node.js and npm
- MongoDB Atlas account
- Git

**Clone the repository**

```bash
git clone https://github.com/MandaSasank/TaskNest.git
cd TaskNest
```

**Install backend dependencies**

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

**Install frontend dependencies**

Open another terminal:

```bash
cd TaskNest/client
npm install
```

## 6. Running the Application

**Start the backend**

```bash
cd server
npm run dev
```

Backend runs at:

`http://localhost:5000`

**Start the frontend**

```bash
cd client
npm run dev
```

Frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser.

## 7. Screenshots and Demonstration

Add application screenshots here:

- Dashboard
- Task Management
- Notes Management
- Subject Management
- Calendar
- Analytics
- Focus Timer
- Settings

**Live Demo:** Add deployment URL after deployment.

## 8. AI Development Experience – CodeZero

CodeZero AI IDE was used as an AI development assistant during the development of TaskNest.

It supported the development process through code suggestions, project structure guidance, implementation assistance, debugging support, and code improvement recommendations.

AI-generated suggestions were reviewed and verified before being incorporated into the project. Application functionality was tested independently.

## 9. Specific CodeZero Activities

**Activity 1 – Project Setup**
- Used CodeZero to assist with project structure and organization.
- Reviewed its suggestions and arranged the frontend and backend folders.

**Activity 2 – Backend Development**
- Used CodeZero for assistance with Express.js APIs, authentication, and MongoDB integration.
- Reviewed and tested the backend implementation.

**Activity 3 – Frontend Development**
- Used CodeZero to assist with React components, page structure, and UI implementation.
- Reviewed the suggestions and verified the application interface.

**Activity 4 – Debugging**
- Used CodeZero to understand and troubleshoot frontend and backend errors.
- Tested the suggested fixes to confirm the application worked correctly.

**Activity 5 – Code Review and Improvements**
- Used CodeZero to review code organization, readability, and possible improvements.
- Evaluated suggestions and verified the final changes.

## Conclusion

TaskNest provides a centralized platform for managing academic tasks, subjects, notes, and productivity. The project demonstrates full-stack web development using the MERN stack, REST API integration, database management, and AI-assisted development using CodeZero.
