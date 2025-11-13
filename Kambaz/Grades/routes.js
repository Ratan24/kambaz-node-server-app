import GradesDao from "./dao.js";

export default function GradesRoutes(app, db) {
  const dao = GradesDao(db);

  const findGradesForStudent = (req, res) => {
    const { uid } = req.params;
    res.json(dao.findGradesForStudent(uid));
  };

  const findGradesForAssignment = (req, res) => {
    const { aid } = req.params;
    res.json(dao.findGradesForAssignment(aid));
  };

  const findGradeById = (req, res) => {
    const { gid } = req.params;
    res.json(dao.findGradeById(gid));
  };

  const createGrade = (req, res) => {
    const newGrade = dao.createGrade(req.body);
    res.json(newGrade);
  };

  const updateGrade = (req, res) => {
    const { gid } = req.params;
    const updated = dao.updateGrade(gid, req.body);
    res.json(updated);
  };

  const deleteGrade = (req, res) => {
    const { gid } = req.params;
    dao.deleteGrade(gid);
    res.sendStatus(200);
  };

  app.get("/api/students/:uid/grades", findGradesForStudent);
  app.get("/api/assignments/:aid/grades", findGradesForAssignment);
  app.get("/api/grades/:gid", findGradeById);
  app.post("/api/grades", createGrade);
  app.put("/api/grades/:gid", updateGrade);
  app.delete("/api/grades/:gid", deleteGrade);
}

