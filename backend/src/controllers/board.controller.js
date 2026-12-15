const { z } = require("zod");
const service = require("../services/board.service");

const listSchema = z.object({ title: z.string().min(1) });

const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().nullable().optional(),
  dueDate: z.string().datetime().nullable().optional(),
  assigneeId: z.number().int().nullable().optional(),
  listId: z.number().int().optional(),
  position: z.number().int().optional(),
});

const wrap = (fn) => async (req, res, next) => {
  try {
    await fn(req, res);
  } catch (err) {
    next(err);
  }
};

const createList = wrap(async (req, res) => {
  const data = listSchema.parse(req.body);
  res.status(201).json(await service.createList(Number(req.params.id), data));
});

const updateList = wrap(async (req, res) => {
  const data = listSchema.partial().parse(req.body);
  res.json(await service.updateList(Number(req.params.id), data));
});

const deleteList = wrap(async (req, res) => {
  await service.deleteList(Number(req.params.id));
  res.status(204).end();
});

const createTask = wrap(async (req, res) => {
  const { listId, position, ...data } = taskSchema.parse(req.body);
  res.status(201).json(await service.createTask(Number(req.params.id), data));
});

const updateTask = wrap(async (req, res) => {
  const data = taskSchema.partial().parse(req.body);
  res.json(await service.updateTask(Number(req.params.id), req.projectId, data));
});

const deleteTask = wrap(async (req, res) => {
  await service.deleteTask(Number(req.params.id));
  res.status(204).end();
});

module.exports = { createList, updateList, deleteList, createTask, updateTask, deleteTask };