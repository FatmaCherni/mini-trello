const { z } = require("zod");
const service = require("../services/project.service");

const projectSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
});

async function create(req, res, next) {
  try {
    const data = projectSchema.parse(req.body);
    res.status(201).json(await service.createProject(req.user.id, data));
  } catch (err) {
    next(err);
  }
}

async function list(req, res, next) {
  try {
    res.json(await service.listProjects(req.user.id));
  } catch (err) {
    next(err);
  }
}

async function get(req, res, next) {
  try {
    res.json(await service.getProject(Number(req.params.id)));
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const data = projectSchema.partial().parse(req.body);
    res.json(await service.updateProject(Number(req.params.id), data));
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await service.deleteProject(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

module.exports = { create, list, get, update, remove };