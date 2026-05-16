import { Router } from "express";
import { registerUser, loginUser ,refreshTokenController,LogoutCntroller} from "../controllers/auth.controller.js";
const router = Router();



router.post(
    '/register',
   registerUser
);

router.post(
    '/login',
   loginUser
);

router.post(
    '/refresh',
   refreshTokenController
);

router.post(
    '/logout',
    LogoutCntroller
);

export default router;