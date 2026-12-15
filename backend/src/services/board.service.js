const prisma = require("../lib/prisma");

async function createList(projectId, { title }) {
  const last = await prisma.list.aggregate({ where: { projectId }, _max: { position: true } });
  return prisma.list.create({
    data: { title, projectId, position: (last._max.position ?? -1) + 1 },
  });
}

function updateList(id, data) {
  return prisma.list.update({ where: { id }, data });
}

function deleteList(id) {
  return prisma.list.delete({ where: { id } });
}

async function createTask(listId, data) {
  const last = await prisma.task.aggregate({ where: { listId }, _max: { position: true } });
  return prisma.task.create({
    data: { ...data, listId, position: (last._max.position ?? -1) + 1 },
  });
}

async function updateTask(id, projectId, data) {
  if (data.listId !== undefined) {
    const list = await prisma.list.findUnique({ where: { id: data.listId } });
    if (!list || list.projectId !== projectId) {
      const err = new Error("Liste invalide");
      err.status = 400;
      throw err;
    }
  }
  if (data.assigneeId) {
    const member = await prisma.projectMember.findUnique({
      where: { userId_projectId: { userId: data.assigneeId, projectId } },
    });
    if (!member) {
      const err = new Error("L'assigné doit être membre du projet");
      err.status = 400;
      throw err;
    }
  }
  return prisma.task.update({ where: { id }, data });
}

function deleteTask(id) {
  return prisma.task.delete({ where: { id } });
}

module.exports = { createList, updateList, deleteList, createTask, updateTask, deleteTask };