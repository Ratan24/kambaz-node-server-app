import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {
  const findEnrollmentsForStudent = (uid) => {
    const { enrollments } = db;
    return enrollments.filter((e) => e.student === uid || e.user === uid);
  };

  const findEnrollmentsForCourse = (cid) => {
    const { enrollments } = db;
    return enrollments.filter((e) => e.course === cid);
  };

  const findEnrollmentByUserAndCourse = (userId, courseId) => {
    const { enrollments } = db;
    return enrollments.find(
      (e) => (e.user === userId || e.student === userId) && e.course === courseId
    );
  };

  const enrollStudentInCourse = (enrollment) => {
    const newEnrollment = {
      ...enrollment,
      _id: uuidv4(),
    };
    db.enrollments = [...db.enrollments, newEnrollment];
    return newEnrollment;
  };

  const unenrollStudentFromCourse = (eid) => {
    const { enrollments } = db;
    db.enrollments = enrollments.filter((e) => e._id !== eid);
  };

  const enrollUserInCourse = (userId, courseId) => {
    const newEnrollment = {
      _id: uuidv4(),
      user: userId,
      course: courseId,
    };
    db.enrollments = [...db.enrollments, newEnrollment];
    return newEnrollment;
  };

  const unenrollUserFromCourse = (userId, courseId) => {
    const { enrollments } = db;
    db.enrollments = enrollments.filter(
      (e) => !((e.user === userId || e.student === userId) && e.course === courseId)
    );
  };

  return {
    findEnrollmentsForStudent,
    findEnrollmentsForCourse,
    findEnrollmentByUserAndCourse,
    enrollStudentInCourse,
    unenrollStudentFromCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
  };
}

