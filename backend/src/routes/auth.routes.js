const router = require("express").Router();
const { register, login } = require("../controllers/auth.controller");
const authenticate = require("../middlewares/authenticate");

router.post("/register", register);
router.post("/login", login);

router.get("/me", authenticate, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;