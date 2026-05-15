# Feedback Management System (FMS)

A centralized full-stack web application for managing participant feedback, built with **React + FastAPI + SQLite**.

---

## Features

- Submit, view, edit, and delete feedback
- Search by keyword across name, program, and comments
- Filter by rating (1–5) and program/training name
- Dashboard with total count, average rating, and rating distribution chart
- Responsive UI that works on desktop and mobile

---

## Technology Stack

| Layer      | Technology              |
|------------|-------------------------|
| Frontend   | React 18 + Vite         |
| Backend    | FastAPI (Python 3.10+)  |
| Database   | SQLite (via SQLAlchemy) |
| HTTP Client| Axios                   |
| Routing    | React Router v6         |

---

## Project Structure

```
FeedbackManagementSystem/
├── backend/
│   ├── main.py           # FastAPI app entry point
│   ├── database.py       # SQLAlchemy engine + session
│   ├── models.py         # ORM model (Feedback table)
│   ├── schemas.py        # Pydantic request/response models
│   ├── crud.py           # DB operations (create, read, update, delete, search)
│   ├── routers/
│   │   └── feedback.py   # API route handlers
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx           # Router setup
│       ├── api.js            # Axios base instance
│       ├── index.css         # Global styles
│       ├── services/
│       │   └── feedbackService.js  # API service layer
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── FeedbackCard.jsx
│       │   ├── RatingStars.jsx
│       │   ├── StatCard.jsx
│       │   └── SearchFilter.jsx
│       └── pages/
│           ├── Dashboard.jsx
│           ├── SubmitFeedback.jsx
│           ├── FeedbackList.jsx
│           ├── FeedbackDetail.jsx
│           └── EditFeedback.jsx
├── database/
│   └── schema.sql        # SQL schema + sample data
├── screenshots/          # UI screenshots
├── docs/
├── .gitignore
└── README.md
```

---

## Setup Instructions

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm or yarn

---

### Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn main:app --reload
```

The backend runs at **http://localhost:8000**

Interactive API docs: **http://localhost:8000/docs**

---

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The frontend runs at **http://localhost:5173**

---

### Database Setup

The SQLite database (`feedback.db`) is created automatically when the backend starts.

To manually load sample data:

```bash
cd backend
sqlite3 feedback.db < ../database/schema.sql
```

---

## API Endpoints

| Method | Endpoint              | Description                  |
|--------|-----------------------|------------------------------|
| GET    | `/`                   | Health check                 |
| GET    | `/feedback`           | List all feedback            |
| GET    | `/feedback/{id}`      | Get feedback by ID           |
| POST   | `/feedback`           | Submit new feedback          |
| PUT    | `/feedback/{id}`      | Update feedback              |
| DELETE | `/feedback/{id}`      | Delete feedback              |
| GET    | `/feedback/search`    | Search & filter feedback     |
| GET    | `/feedback/stats`     | Dashboard statistics         |

### Request/Response Examples

**POST /feedback**
```json
{
  "participant_name": "Alice Johnson",
  "program_name": "Python Fullstack Bootcamp",
  "rating": 5,
  "comments": "Excellent training experience!"
}
```

**GET /feedback/search?keyword=python&rating=5**
```json
{
  "total": 2,
  "results": [
    {
      "feedback_id": 1,
      "participant_name": "Alice Johnson",
      "program_name": "Python Fullstack Bootcamp",
      "rating": 5,
      "comments": "Excellent training experience!",
      "submitted_at": "2026-05-14T10:30:00"
    }
  ]
}
```

---

## Database Schema

```sql
CREATE TABLE feedback (
    feedback_id      INTEGER PRIMARY KEY AUTOINCREMENT,
    participant_name VARCHAR(100) NOT NULL,
    program_name     VARCHAR(200) NOT NULL,
    rating           INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comments         TEXT,
    submitted_at     DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## Rating Scale

| Rating | Label     |
|--------|-----------|
| 1      | Poor      |
| 2      | Fair      |
| 3      | Good      |
| 4      | Very Good |
| 5      | Excellent |

---

## Future Enhancements (Phase 2+)

- User authentication & role-based access
- Analytics dashboards with charts
- Sentiment analysis on comments
- AI-powered semantic search
- Cloud deployment (AWS / Azure)
- Email notifications

---

## GitHub Repository Naming Convention

```
<BatchCode>_<ParticipantName>_FMS
```

Example: `AFDE_Jan26_Rahul_FMS`
