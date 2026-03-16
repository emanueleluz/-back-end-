const taskRepo = require("../repositories/task.repo");

async function list(req, res, next) {
  try {
    const tasks = await taskRepo.listByUserId(req.user.id);

    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "title obrigatório" });
    }

    const id = await taskRepo.createTask({
      userId: req.user.id,
      title
    });

    res.status(201).json({
      id,
      title,
      done: 0
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  list,
  create
};