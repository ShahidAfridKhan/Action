// Student Feedback Portal - Main Application

class FeedbackPortal {
  constructor() {
    this.feedback = [];
  }

  addFeedback(studentId, courseId, rating, comment) {
    // Validate rating is between 1 and 5
    if (rating < 1 || rating > 5 || !Number.isInteger(rating)) {
      throw new Error('Rating must be between 1 and 5');
    }
    const feedback = {
      id: Date.now(),
      studentId,
      courseId,
      rating,
      comment,
      createdAt: new Date().toISOString()
    };
    this.feedback.push(feedback);
    return feedback;
  }

  getFeedbackByCourse(courseId) {
    return this.feedback.filter(f => f.courseId === courseId);
  }

  getAverageRating(courseId) {
    const courseFeedback = this.getFeedbackByCourse(courseId);
    if (courseFeedback.length === 0) return 0;
    const sum = courseFeedback.reduce((acc, f) => acc + f.rating, 0);
    return (sum / courseFeedback.length).toFixed(2);
  }

  getAllFeedback() {
    return this.feedback;
  }
}

module.exports = FeedbackPortal;