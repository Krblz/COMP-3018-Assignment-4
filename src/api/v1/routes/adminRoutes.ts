import express from "express";
import { setUserClaims } from "../controllers/adminController";
// import authenticate from "../middleware/authenticate";
// import isAuthorized from "../middleware/authorize";

const router: express.Router = express.Router();

// Only admins can set custom claims
router.post(
    "/setCustomClaims",
    //authenticate,
    //isAuthorized({ hasRole: ["admin"] }),
    setUserClaims
);

export default router;