-- Feedback Management System - Database Schema
-- SQLite compatible

CREATE TABLE IF NOT EXISTS feedback (
    feedback_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    participant_name VARCHAR(100) NOT NULL,
    program_name  VARCHAR(200) NOT NULL,
    rating        INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comments      TEXT,
    submitted_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster search queries
CREATE INDEX IF NOT EXISTS idx_feedback_rating      ON feedback (rating);
CREATE INDEX IF NOT EXISTS idx_feedback_program     ON feedback (program_name);
CREATE INDEX IF NOT EXISTS idx_feedback_submitted   ON feedback (submitted_at DESC);

-- Sample data for testing
INSERT INTO feedback (participant_name, program_name, rating, comments) VALUES
    ('Alice Johnson',  'Python Fullstack Bootcamp', 5, 'Excellent training! The instructors were very knowledgeable and the hands-on projects were great.'),
    ('Bob Smith',      'React Frontend Development', 4, 'Very informative course. Would have liked more time on advanced hooks.'),
    ('Carol Williams', 'Python Fullstack Bootcamp', 3, 'Good content but the pace was a bit fast. Needs more practice sessions.'),
    ('David Brown',    'Data Engineering Fundamentals', 5, 'Outstanding program. Covered everything from basics to advanced topics.'),
    ('Eva Martinez',   'React Frontend Development', 2, 'Expected more real-world examples. Concepts were too theoretical.');
