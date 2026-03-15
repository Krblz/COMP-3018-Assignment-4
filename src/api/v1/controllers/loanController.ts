import { Request, Response, NextFunction } from "express";
import { 
    getAllLoansService, 
    getLoanService, 
    createLoanService, 
    updateLoanService, 
    deleteLoanService 
} from "../services/loanService";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { ServiceError } from "../errors/errors";

export const getAllLoans = (req: Request, res: Response) => {
    const loans = getAllLoansService();
    res.status(HTTP_STATUS.OK).json({ 
        message: "Loan applications retrieved", 
        count: loans.length,
        data: loans 
    });
};

export const getLoan = (req: Request, res: Response, next: NextFunction) => {
    const loan: number = Number(req.params.id);
    const result = getLoanService(loan);

    if (!result) {
        return next(new ServiceError("Loan application not found", "LOAN_NOT_FOUND", HTTP_STATUS.NOT_FOUND));
    }

    res.status(HTTP_STATUS.OK).json({ message: result });
};

export const createLoan = (req: Request, res: Response) => {
    const { applicant, amount, status } = req.body;
    const newAmount = Number(amount);

    if (!applicant) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: applicant" });
    }
    if (!newAmount) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: amount" });
    }

    const result = createLoanService(applicant, newAmount, status)
    res.status(HTTP_STATUS.CREATED).json({ message: "Loan application created", data: result });
};

export const updateLoan = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { applicant, amount, status } = req.body;
    const newAmount = amount !== undefined ? Number(amount) : undefined;

    const result = updateLoanService(id, applicant, newAmount, status);

    if (result === undefined) {
        res.status(HTTP_STATUS.NOT_FOUND).json({ error: `Loan not found` });
        return;
    }

    res.status(HTTP_STATUS.OK).json({ message: result });
};

export const deleteLoan = (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id);

    if (!isValidId(id)) {
        return next(new ServiceError("Id must be numerical", "INVALID_ID", HTTP_STATUS.BAD_REQUEST));
    }

    const result = deleteLoanService(id);

    if (result) {
        res.status(HTTP_STATUS.OK).json({ success: true, message: "Loan deleted" });
    } else {
        next(new ServiceError("Loan application not found", "LOAN_NOT_FOUND", HTTP_STATUS.NOT_FOUND));
    }
};

function isValidId(id: number): boolean {
    if (Number.isNaN(id)) {
        return false;
    }
    return true;
}