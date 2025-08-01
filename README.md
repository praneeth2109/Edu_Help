# EduHelp - Online Tutoring Support for School Students

A full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) that connects students with tutors for online learning support.

## Features

### For Students
- **User Registration & Login**: Secure authentication system
- **Ask Doubts**: Post questions in different subjects
- **View Notes**: Access study materials uploaded by tutors
- **Track Progress**: View your asked questions and their answers

### For Tutors
- **User Registration & Login**: Join as a tutor
- **Upload Notes**: Share study materials with students
- **Answer Doubts**: Help students by answering their questions
- **Manage Content**: View and organize uploaded materials

## Tech Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: Database
- **Mongoose**: ODM for MongoDB
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

### Frontend
- **React.js**: Frontend framework
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **CSS3**: Styling

## Project Structure

```
EduHelp/
├── eduhelp-backend/                    # Node.js + Express + MongoDB Backend
│   ├── models/
│   │   ├── User.js                    # User schema (name, email, password, role)
│   │   ├── Doubt.js                   # Doubt schema (user, question, answer)
│   │   └── Note.js                    # Note schema (user, title, content)
│   ├── routes/
│   │   ├── auth.js                    # /api/auth/register, /api/auth/login
│   │   ├── doubts.js                  # /api/doubts (POST, GET, PATCH)
│   │   └── notes.js                   # /api/notes (POST, GET)
│   ├── .env                           # MongoDB URI, PORT
│   ├── package.json                   # Dependencies, scripts
│   └── server.js                      # Express server, MongoDB connection
│
├── eduhelp-client/                    # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx            # Navigation bar
│   │   ├── pages/
│   │   │   ├── Home.jsx              # Landing page
│   │   │   ├── Login.jsx             # Login form
│   │   │   ├── Register.jsx          # Registration form
│   │   │   ├── Dashboard.jsx         # User dashboard
│   │   │   ├── student/
│   │   │   │   ├── AskDoubt.jsx      # Submit doubts
│   │   │   │   ├── Notes.jsx         # View notes
│   │   │   │   └── ViewDoubts.jsx    # View own doubts
│   │   │   └── tutor/
│   │   │       ├── UploadNotes.jsx   # Upload notes
│   │   │       └── ViewDoubts.jsx    # View all doubts, answer them
│   │   ├── App.js                     # Main app, routing
│   │   ├── App.css                    # Styles
│   │   └── index.js                   # React entry point
│   ├── package.json                   # React dependencies
│   └── public/                        # Static files
│
└── README.md                          # Project documentation
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd eduhelp-backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   - Edit `.env` file
   - Add your MongoDB Atlas connection string
   - Set PORT (default: 5000)

4. **Start the server**:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd eduhelp-client
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Doubts
- `GET /api/doubts` - Get all doubts (tutors)
- `GET /api/doubts/my-doubts?userId=id` - Get user's doubts (students)
- `POST /api/doubts` - Create new doubt
- `PATCH /api/doubts/:id/answer` - Answer a doubt

### Notes
- `GET /api/notes` - Get all notes
- `GET /api/notes/my-notes?tutorId=id` - Get tutor's notes
- `POST /api/notes` - Create new note
- `GET /api/notes/subject/:subject` - Get notes by subject
- `GET /api/notes/grade/:grade` - Get notes by grade

## Usage

### For Students
1. Register/Login as a student
2. Navigate to "Ask Doubts" to post questions
3. Browse "Notes" to access study materials
4. Check "My Doubts" to see your questions and answers

### For Tutors
1. Register/Login as a tutor
2. Upload study notes in "Upload Notes"
3. Answer student doubts in "View Doubts"
4. Manage your content

## Deployment

### Backend Deployment (Render)
1. Create a Render account
2. Connect your GitHub repository
3. Set environment variables
4. Deploy the backend

### Frontend Deployment (Vercel)
1. Create a Vercel account
2. Import your GitHub repository
3. Configure build settings
4. Deploy the frontend

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For any questions or support, please contact the development team. 