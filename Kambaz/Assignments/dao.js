import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao(db) {
  const findAssignmentsForCourse = (cid) => {
    const { assignments } = db;
    return assignments.filter((a) => a.course === cid);
  };

  const findAssignmentById = (aid) => {
    const { assignments } = db;
    return assignments.find((a) => a._id === aid);
  };

  const createAssignment = (assignment) => {
    const newAssignment = {
      ...assignment,
      _id: uuidv4(),
    };
    db.assignments = [...db.assignments, newAssignment];
    return newAssignment;
  };

  const updateAssignment = (aid, updates) => {
    const { assignments } = db;
    db.assignments = assignments.map((a) =>
      a._id === aid ? { ...a, ...updates } : a
    );
    return db.assignments.find((a) => a._id === aid);
  };

  const deleteAssignment = (aid) => {
    const { assignments } = db;
    db.assignments = assignments.filter((a) => a._id !== aid);
  };

  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  };
}

