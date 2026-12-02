// Student Feedback Portal - Main Application

class FeedbackPortal {
  constructor() {
    this.feedback = [];
  }

  /**
   * Add feedback for a course
   * @param {string} studentId - Student identifier
   * @param {string} courseId - Course identifier
   * @param {number} rating - Rating from 1 to 5 (inclusive)
   * @param {string} comment - Feedback comment
   * @returns {Object} Created feedback object
   * @throws {Error} If rating is not an integer between 1 and 5
   */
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

  /**
   * Get all feedback for a specific course
   * @param {string} courseId - Course identifier
   * @returns {Array} Array of feedback objects for the course
   */
  getFeedbackByCourse(courseId) {
    return this.feedback.filter(f => f.courseId === courseId);
  }

  /**
   * Calculate average rating for a course
   * @param {string} courseId - Course identifier
   * @returns {string} Average rating as string with 2 decimal places, or "0" if no feedback
   */
  getAverageRating(courseId) {
    const courseFeedback = this.getFeedbackByCourse(courseId);
    if (courseFeedback.length === 0) return '0';
    const sum = courseFeedback.reduce((acc, f) => acc + f.rating, 0);
    return (sum / courseFeedback.length).toFixed(2);
  }

  /**
   * Get all feedback entries
   * @returns {Array} Array of all feedback objects
   */
  getAllFeedback() {
    return this.feedback;
  }

  /**
   * Get all feedback submitted by a specific student
   * @param {string} studentId - The student ID to filter by
   * @returns {Array} Array of feedback objects for the student
   */
  getFeedbackByStudent(studentId) {
    return this.feedback.filter(f => f.studentId === studentId);
  }

  /**
   * Export all feedback as CSV string
   * @returns {string} CSV formatted feedback data
   */
  exportToCSV() {
    const headers = ['id', 'studentId', 'courseId', 'rating', 'comment', 'createdAt'];
    const rows = this.feedback.map(f => [
      f.id,
      f.studentId,
      f.courseId,
      f.rating,
      `"${f.comment.replace(/"/g, '""')}"`,
      f.createdAt
    ]);
    return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  }
}

module.exports = FeedbackPortal;