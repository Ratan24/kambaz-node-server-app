import { v4 as uuidv4 } from "uuid";

export default function GradesDao(db) {
  let { grades } = db;

  const findGradesForStudent = (uid) =>
    grades.filter((g) => g.student === uid);

  const findGradesForAssignment = (aid) =>
    grades.filter((g) => g.assignment === aid);

  const findGradeById = (gid) =>
    grades.find((g) => g._id === gid);

  const createGrade = (grade) => {
    const newGrade = {
      ...grade,
      _id: uuidv4(),
    };
    grades = [...grades, newGrade];
    return newGrade;
  };

  const updateGrade = (gid, updates) => {
    grades = grades.map((g) =>
      g._id === gid ? { ...g, ...updates } : g
    );
    return grades.find((g) => g._id === gid);
  };

  const deleteGrade = (gid) => {
    grades = grades.filter((g) => g._id !== gid);
  };

  return {
    findGradesForStudent,
    findGradesForAssignment,
    findGradeById,
    createGrade,
    updateGrade,
    deleteGrade,
  };
}

