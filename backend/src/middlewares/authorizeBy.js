const prisma = require("../lib/prisma");

function authorizeBy(resource, ...roles) {
  return async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      let projectId;

      if (resource === "list") {
        const list = await prisma.list.findUnique({ where: { id } });
        projectId = list?.projectId;
      } else {
        const task = await prisma.task.findUnique({ where: { id }, include: { list: true } });
        projectId = task?.list.projectId;
      }

      if (!projectId) return res.status(404).json({ message: "Ressource introuvable" });

      const membership = await prisma.projectMember.findUnique({
        where: { userId_projectId: { userId: req.user.id, projectId } },
      });
      if (!membership) return res.status(404).json({ message: "Ressource introuvable" });
      if (roles.length && !roles.includes(membership.role)) {
        return res.status(403).json({ message: "Accès refusé" });
      }

      req.projectId = projectId;
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = authorizeBy;
