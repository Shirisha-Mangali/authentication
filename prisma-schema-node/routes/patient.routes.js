import express from "express";
import { getMyProfile } from "../controllers/patient.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get(
  "/me",
  authenticate,
  authorizeRoles("PATIENT"),
  getMyProfile
);

export default router;
