import express from "express";
import { signUp } from "./auth/auth.controller";

const router = express.Router();

router.post("/auth/signup", signUp);

export const appRoute = router;
