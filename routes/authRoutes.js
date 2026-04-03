const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

// GET Routes for HTML delivery
router.get("/register", authController.getRegisterForm);
router.get("/login", authController.getLoginForm);
router.get("/perfil", authMiddleware, authController.getPerfilPage); // Protected page

// POST Routes for authentication logic
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authController.logout);

// API route for getting current user info
router.get("/api/me", authMiddleware, authController.getMe);

module.exports = router;
