# Student Feedback Portal

A simple portal for students to submit feedback on courses.

## Features
- Submit feedback with rating (1-5) and comments
- View feedback by course
- Calculate average ratings

## API

### `addFeedback(studentId, courseId, rating, comment)`
Adds feedback for a course.
- `rating` must be between 1 and 5 (inclusive)
- Throws error if rating is invalid

### `getFeedbackByCourse(courseId)`
Returns all feedback for a specific course.

### `getAverageRating(courseId)`
Returns average rating for a course (2 decimal places).

### `getAllFeedback()`
Returns all feedback entries.

## Installation
```bash
npm install
```

## Testing
```bash
npm test
```