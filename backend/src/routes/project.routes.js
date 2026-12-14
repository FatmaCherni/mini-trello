const router = require("express").Router();
const authenticate = require("../middlewares/authenticate");
const authorize = require("../middlewares/authorize");
const c = require("../controllers/project.controller");

router.use(authenticate);

router.post("/", c.create);
router.get("/", c.list);
router.get("/:id", authorize(), c.get);
router.put("/:id", authorize("ADMIN"), c.update);
router.delete("/:id", authorize("ADMIN"), c.remove);

module.exports = router;