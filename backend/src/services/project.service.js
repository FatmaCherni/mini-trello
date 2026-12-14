const prisma = require("../lib/prisma");

function createProject(userId, { name, description }) {
  return prisma.project.create({
    data: {
      name,
      description,
      members: { create: { userId, role: "ADMIN" } },
    },
  });
}

function listProjects(userId) {
  return prisma.project.findMany({
    where: { members: { some: { userId } } },
    orderBy: { createdAt: "desc" },
  });
}

function getProject(id) {
  return prisma.project.findUnique({
    where: { id },
    include: {
      members: { include: { user: { select: { id: true, name: true, email: true } } } },
      lists: { orderBy: { position: "asc" }, include: { tasks: { orderBy: { position: "asc" } } } },
    },
  });
}

function updateProject(id, data) {
  return prisma.project.update({ where: { id }, data });
}

function deleteProject(id) {
  return prisma.project.delete({ where: { id } });
}

module.exports = { createProject, listProjects, getProject, updateProject, deleteProject };