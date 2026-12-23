import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth";
import * as authController from "../controllers/auth.controller";
import { body } from "../middleware/validation";

const router = Router();

router.post(
  "/register",
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  body("fullName").notEmpty(),
  authController.register
);
router.post(
  "/login",
  body("email").isEmail(),
  body("password").notEmpty(),
  authController.login
);
router.get("/me", authenticate, authController.me);
router.post("/language", authenticate, body("language").isIn(["EN", "TA", "HI"]), authController.changeLanguage);
router.post("/logout", authController.logout);

export default router;
