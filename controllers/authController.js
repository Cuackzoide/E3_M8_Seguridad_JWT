const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");
const userModel = require("../models/userModel");

const SECRET_KEY = process.env.SECRET_KEY || "tuClaveSecretaSuperSegura123";

// GET Forms
const getRegisterForm = (req, res) => {
  res.sendFile(path.join(__dirname, "../public/register.html"));
};

const getLoginForm = (req, res) => {
  res.sendFile(path.join(__dirname, "../public/login.html"));
};

const getPerfilPage = (req, res) => {
  res.sendFile(path.join(__dirname, "../public/perfil.html"));
};

// GET User Info (For the small script in perfil.html)
const getMe = (req, res) => {
  res.json({
    username: req.usuario.username,
    rol: req.usuario.rol
  });
};

// POST Registration
const register = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.redirect("/register?error=Faltan+datos");
  }

  const userExists = userModel.findUserByUsername(username);
  if (userExists) {
    return res.send("<h1>Error</h1><p>El usuario ya existe.</p><a href='/register'>Volver</a>");
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    userModel.addUser({ username, password: hashedPassword });
    res.redirect("/login?success=1");
  } catch (error) {
    res.status(500).send("Error al registrar");
  }
};

// POST Login
const login = async (req, res) => {
  const { username, password } = req.body;

  const user = userModel.findUserByUsername(username);
  if (!user) {
    return res.redirect("/login?error=Credenciales+inválidas");
  }

  try {
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.redirect("/login?error=Credenciales+inválidas");
    }

    const payload = { username: user.username, rol: "usuario" };
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });

    // Set cookie and redirect
    res.cookie("token", token, { httpOnly: true, secure: false }); // secure: true in production
    res.redirect("/perfil");
  } catch (error) {
    res.status(500).send("Error al iniciar sesión");
  }
};

// POST Logout
const logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};

module.exports = {
  getRegisterForm,
  getLoginForm,
  getPerfilPage,
  getMe,
  register,
  login,
  logout,
};
