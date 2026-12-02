// Tests for Student Feedback Portal

const FeedbackPortal = require('../src/app');

describe('FeedbackPortal', () => {
  let portal;

  beforeEach(() => {
    portal = new FeedbackPortal();
  });

  test('should add valid feedback with rating 1-5', () => {
    const feedback = portal.addFeedback('student1', 'course1', 4, 'Great course!');
    expect(feedback.rating).toBe(4);
    expect(feedback.studentId).toBe('student1');
    expect(feedback.courseId).toBe('course1');
  });

  test('should reject feedback with rating < 1', () => {
    expect(() => {
      portal.addFeedback('student1', 'course1', 0, 'Bad');
    }).toThrow('Rating must be between 1 and 5');
  });

  test('should reject feedback with rating > 5', () => {
    expect(() => {
      portal.addFeedback('student1', 'course1', 6, 'Too high');
    }).toThrow('Rating must be between 1 and 5');
  });

  test('should calculate average rating correctly', () => {
    portal.addFeedback('s1', 'course1', 4, 'Good');
    portal.addFeedback('s2', 'course1', 5, 'Excellent');
    portal.addFeedback('s3', 'course1', 3, 'Average');
    expect(portal.getAverageRating('course1')).toBe('4.00');
  });

  test('should return 0 for course with no feedback', () => {
    expect(portal.getAverageRating('nonexistent')).toBe(0);
  });
});