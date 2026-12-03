const express = require("express")
const router = express.Router();


//const {} = require("../controller/authController");
const { registerUser, loginUser } = require("../controller/authcontoller");

router.post("/register",registerUser);
router.post("/login",loginUser);


module.exports = router;