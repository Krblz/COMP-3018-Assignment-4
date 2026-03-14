import express, { Router } from "express";
import {
    getAllLoans,
    getLoan,
    createLoan,
    updateLoan,
    deleteLoan
} from "../controllers/loanController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

// router.get("/loans", getAllLoans);
// router.get("/loans/:id", getLoan);
// router.post("/loans", createLoan);
// router.put("/loans/:id", updateLoan);
// router.delete("/loans/:id", deleteLoan);

router.get("/loans", authenticate, isAuthorized({ hasRole: ["admin", "officer"] }), getAllLoans);
router.get("/loans/:id", authenticate, isAuthorized({ hasRole: ["admin", "officer"] }), getLoan);
router.post("/loans", authenticate, isAuthorized({ hasRole: ["admin", "manager"] }), createLoan);
router.put("/loans/:id", authenticate, isAuthorized({ hasRole: ["admin", "manager"] }), updateLoan);
router.delete("/loans/:id", authenticate, isAuthorized({ hasRole: ["admin"] }), deleteLoan);

export default router;