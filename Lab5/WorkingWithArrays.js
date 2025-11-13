let todos = [
  { id: 1, title: "Task 1", completed: false, description: "Desc 1" },
  { id: 2, title: "Task 2", completed: true, description: "Desc 2" },
  { id: 3, title: "Task 3", completed: false, description: "Desc 3" },
  { id: 4, title: "Task 4", completed: true, description: "Desc 4" }
];

export default function WorkingWithArrays(app) {

  // ---------------- READ (ALL + FILTER) ----------------
  const getTodos = (req, res) => {
    const { completed } = req.query;

    if (completed !== undefined) {
      const boolValue = completed === "true";
      const filtered = todos.filter((t) => t.completed === boolValue);
      res.json(filtered);
      return;
    }

    res.json(todos);
  };

  // ---------------- READ BY ID ----------------
  const getTodoById = (req, res) => {
    const { id } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    res.json(todo);
  };

  // ---------------- OLD CREATE (GET) ----------------
  const createNewTodo = (req, res) => {
    const newTodo = {
      id: new Date().getTime(),
      title: "New Task",
      completed: false,
      description: "New Description"
    };
    todos.push(newTodo);
    res.json(todos);
  };

  // ---------------- NEW CREATE (POST) ----------------
  const postNewTodo = (req, res) => {
    const newTodo = { ...req.body, id: new Date().getTime() };
    todos.push(newTodo);
    res.json(newTodo);
  };

  // ---------------- OLD DELETE (GET) ----------------
  const removeTodo = (req, res) => {
    const { id } = req.params;
    const index = todos.findIndex((t) => t.id === parseInt(id));
    if (index !== -1) todos.splice(index, 1);
    res.json(todos);
  };

  // ---------------- NEW DELETE (DELETE) ----------------
  const deleteTodo = (req, res) => {
    const { id } = req.params;
    const index = todos.findIndex((t) => t.id === parseInt(id));

    if (index === -1) {
      res.status(404).json({ message: `Unable to delete Todo with ID ${id}` });
      return;
    }

    todos.splice(index, 1);
    res.sendStatus(200);
  };

  // ---------------- OLD UPDATE (GET) ----------------
  const updateTodoTitle = (req, res) => {
    const { id, title } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.title = title;
    res.json(todos);
  };

  const updateTodoCompleted = (req, res) => {
    const { id, completed } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.completed = completed === "true";
    res.json(todos);
  };

  const updateTodoDescription = (req, res) => {
    const { id, description } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.description = description;
    res.json(todos);
  };

  // ---------------- NEW UPDATE (PUT) ----------------
  const updateTodo = (req, res) => {
    const { id } = req.params;
    const index = todos.findIndex((t) => t.id === parseInt(id));

    if (index === -1) {
      res.status(404).json({ message: `Unable to update Todo with ID ${id}` });
      return;
    }

    todos = todos.map((t) =>
      t.id === parseInt(id) ? { ...t, ...req.body } : t
    );

    res.sendStatus(200);
  };

  // ---------------- ROUTES (CORRECT ORDER) ----------------

  // NEW update
  app.put("/lab5/todos/:id", updateTodo);

  // NEW delete
  app.delete("/lab5/todos/:id", deleteTodo);

  // NEW create
  app.post("/lab5/todos", postNewTodo);

  // OLD create
  app.get("/lab5/todos/create", createNewTodo);

  // OLD delete
  app.get("/lab5/todos/:id/delete", removeTodo);

  // OLD updates
  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  app.get("/lab5/todos/:id/completed/:completed", updateTodoCompleted);
  app.get("/lab5/todos/:id/description/:description", updateTodoDescription);

  // READ all
  app.get("/lab5/todos", getTodos);

  // READ by ID
  app.get("/lab5/todos/:id", getTodoById);
}
