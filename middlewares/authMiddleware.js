const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect("/login?error=Sesión+expirada+o+no+iniciada");
  }

  try {
    const payload = jwt.verify(token, process.env.SECRET_KEY || "tuClaveSecretaSuperSegura123");
    req.usuario = payload;
    next();
  } catch (error) {
    res.clearCookie("token");
    return res.redirect("/login?error=Token+inválido");
  }
};

module.exports = authMiddleware;
