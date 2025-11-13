import AssignmentsDao from "./dao.js";

export default function AssignmentsRoutes(app, db) {
  const dao = AssignmentsDao(db);

  const findAssignmentsForCourse = (req, res) => {
    const { cid } = req.params;
    res.json(dao.findAssignmentsForCourse(cid));
  };

  const findAssignmentById = (req, res) => {
    const { aid } = req.params;
    res.json(dao.findAssignmentById(aid));
  };

  const createAssignment = (req, res) => {
    const assignment = dao.createAssignment(req.body);
    res.json(assignment);
  };

  const createAssignmentForCourse = (req, res) => {
    const { cid } = req.params;
    const assignment = {
      ...req.body,
      course: cid,
    };
    const newAssignment = dao.createAssignment(assignment);
    res.send(newAssignment);
  };

  const updateAssignment = (req, res) => {
    const { aid } = req.params;
    const updated = dao.updateAssignment(aid, req.body);
    res.json(updated);
  };

  const deleteAssignment = (req, res) => {
    const { aid } = req.params;
    dao.deleteAssignment(aid);
    res.sendStatus(200);
  };

  app.get("/api/courses/:cid/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:cid/assignments", createAssignmentForCourse);
  app.get("/api/assignments/:aid", findAssignmentById);
  app.post("/api/assignments", createAssignment);
  app.put("/api/assignments/:aid", updateAssignment);
  app.delete("/api/assignments/:aid", deleteAssignment);
}

