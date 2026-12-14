const prisma = require("../lib/prisma");

function authorize(...roles) {
  return async (req, res, next) => {
    try {
      const projectId = Number(req.params.id);
      const membership = await prisma.projectMember.findUnique({
        where: { userId_projectId: { userId: req.user.id, projectId } },
      });

      if (!membership) {
        return res.status(404).json({ message: "Projet introuvable" });
      }
      if (roles.length && !roles.includes(membership.role)) {
        return res.status(403).json({ message: "Accès refusé" });
      }

      req.membership = membership;
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = authorize;