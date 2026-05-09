import { Router } from "express";
import { registerUser, loginUser } from "../controllers/auth.controller.js";
const router = Router();



router.post(
    '/register',
   registerUser
);

router.post(
    '/login',
   loginUser
);

// router.post(
//     '/refresh',
//     authController.refreshToken
// );

// router.post(
//     '/logout',
//     authController.logout
// );

export default router;