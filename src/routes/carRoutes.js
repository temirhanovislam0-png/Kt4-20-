import { Router } from "express";
import CarController from "../controllers/CarController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/", CarController.GetAll);
router.get("/:id", CarController.GetById);
router.post("/", auth.authUser, CarController.Create);
router.patch("/:id", auth.authUser, CarController.Update);
router.delete("/:id", auth.authUser, CarController.Delete);

export default router;


