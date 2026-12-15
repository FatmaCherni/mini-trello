const router = require("express").Router();
const authenticate = require("../middlewares/authenticate");
const authorizeBy = require("../middlewares/authorizeBy");
const c = require("../controllers/board.controller");

router.use(authenticate);

router.put("/:id", authorizeBy("list", "ADMIN", "MEMBER"), c.updateList);
router.delete("/:id", authorizeBy("list", "ADMIN", "MEMBER"), c.deleteList);
router.post("/:id/tasks", authorizeBy("list", "ADMIN", "MEMBER"), c.createTask);

module.exports = router;