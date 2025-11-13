import { v4 as uuidv4 } from "uuid";

export default function ModulesDao(db) {
  const findModulesForCourse = (courseId) => {
    const { modules } = db;
    return modules.filter((module) => module.course === courseId);
  };

  const findModuleById = (mid) => {
    const { modules } = db;
    return modules.find((m) => m._id === mid);
  };

  const createModule = (module) => {
    const newModule = {
      ...module,
      _id: uuidv4(),
    };
    db.modules = [...db.modules, newModule];
    return newModule;
  };

  const updateModule = (mid, updates) => {
    const { modules } = db;
    db.modules = modules.map((m) =>
      m._id === mid ? { ...m, ...updates } : m
    );
    return db.modules.find((m) => m._id === mid);
  };

  const deleteModule = (mid) => {
    const { modules } = db;
    db.modules = modules.filter((m) => m._id !== mid);
  };

  return {
    findModulesForCourse,
    findModuleById,
    createModule,
    updateModule,
    deleteModule,
  };
}

