import { Router } from "express";
import { AuthController } from "../controllers/auth.controller.js";
import { AuthService } from "../services/auth.service.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { validate } from "../middlewares/validateMiddleware.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { loginSchema } from "../validators/auth.validator.js";



const router = Router();

const authRepository = new AuthRepository();
const authService = new AuthService(authRepository);
const authController = new AuthController(authService);


router.post("/login",validate(loginSchema),authController.login)
router.post("/logout",authController.logout)
router.get("/me",authenticate,authController.getCurrentUser)


export default router