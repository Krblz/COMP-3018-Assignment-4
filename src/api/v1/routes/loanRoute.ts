import express, { Router } from "express";
import {
    getAllLoans,
    getLoan,
    createLoan,
    updateLoan,
    deleteLoan
} from "../controllers/loanController";
// import authenticate from "../middleware/authenticate";
// import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

router.get("/loans", getAllLoans);
router.get("/loans/:id", getLoan);
router.post("/loans", createLoan);
router.put("/loans/:id", updateLoan);
router.delete("/loans/:id", deleteLoan);

// router.get("/loans", authenticate, getAllLoans);
// router.get("/loans/:id", authenticate, getLoan);
// router.post("/loans", isAuthorized({ hasRole: ["admin", "lead"] }), createLoan);
// router.put("/loans/:id", isAuthorized({ hasRole: ["admin", "lead"] }), updateLoan);
// router.delete("/loans/:id", isAuthorized({ hasRole: ["admin"] }), deleteLoan);

export default router;