const router = require("express").Router();
const authenticate = require("../middlewares/authenticate");
const authorizeBy = require("../middlewares/authorizeBy");
const c = require("../controllers/board.controller");

router.use(authenticate);

router.put("/:id", authorizeBy("task", "ADMIN", "MEMBER"), c.updateTask);
router.delete("/:id", authorizeBy("task", "ADMIN", "MEMBER"), c.deleteTask);

module.exports = router;