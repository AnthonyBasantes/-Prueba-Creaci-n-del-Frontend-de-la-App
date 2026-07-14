require("dotenv").config();
const app = require("./src/app");
const connectDatabase = require("./src/config/database");
const PORT = process.env.PORT || 3000;
(async () => {
  try {
    await connectDatabase();
    app.listen(PORT, () => console.log(`Servidor activo en http://localhost:${PORT}`));
  } catch (error) {
    console.error("No se pudo iniciar la aplicación:", error.message);
    process.exit(1);
  }
})();
