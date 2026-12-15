import express from "express";
import path from "path";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import connectDB from "./src/config/db.js";

import carRoutes from "./src/routes/carRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

connectDB();

app.use(express.json());

app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));

app.use("/api", userRoutes);
app.use("/api/cars", carRoutes);

const PORT = 6000;

app.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
});