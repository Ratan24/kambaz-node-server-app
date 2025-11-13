import EnrollmentsDao from "./dao.js";

export default function EnrollmentsRoutes(app, db) {
  const dao = EnrollmentsDao(db);

  const findEnrollmentsForStudent = (req, res) => {
    const { uid } = req.params;
    res.json(dao.findEnrollmentsForStudent(uid));
  };

  const findEnrollmentsForCourse = (req, res) => {
    const { cid } = req.params;
    res.json(dao.findEnrollmentsForCourse(cid));
  };

  const enrollStudentInCourse = (req, res) => {
    const enrollment = dao.enrollStudentInCourse(req.body);
    res.json(enrollment);
  };

  const unenrollStudentFromCourse = (req, res) => {
    const { eid } = req.params;
    dao.unenrollStudentFromCourse(eid);
    res.sendStatus(200);
  };

  const findEnrollmentsForCurrentUser = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const enrollments = dao.findEnrollmentsForStudent(currentUser._id);
    res.json(enrollments);
  };

  const enrollCurrentUserInCourse = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { courseId } = req.params;
    const enrollment = dao.enrollUserInCourse(currentUser._id, courseId);
    res.json(enrollment);
  };

  const unenrollCurrentUserFromCourse = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { courseId } = req.params;
    dao.unenrollUserFromCourse(currentUser._id, courseId);
    res.sendStatus(200);
  };

  app.get("/api/students/:uid/enrollments", findEnrollmentsForStudent);
  app.get("/api/courses/:cid/enrollments", findEnrollmentsForCourse);
  app.post("/api/enrollments", enrollStudentInCourse);
  app.delete("/api/enrollments/:eid", unenrollStudentFromCourse);
  app.get("/api/users/current/enrollments", findEnrollmentsForCurrentUser);
  app.post("/api/users/current/courses/:courseId/enrollments", enrollCurrentUserInCourse);
  app.delete("/api/users/current/courses/:courseId/enrollments", unenrollCurrentUserFromCourse);
}

