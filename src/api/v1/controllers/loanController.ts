import { Request, Response } from "express";
import { 
    getAllLoansService, 
    getLoanService, 
    createLoanService, 
    updateLoanService, 
    deleteLoanService 
} from "../services/loanService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const getAllLoans = (req: Request, res: Response) => {
    const loans = getAllLoansService();
    res.status(200).json({ message: "Get all Loans", data: loans });
};

export const getLoan = (req: Request, res: Response) => {
    const loan: number = Number(req.params.id);
    const result = getLoanService(loan);
    res.status(201).send({ message: "Get specific Loans", data: result });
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
    if (!status) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: status" });
    }

    const result = createLoanService(applicant, newAmount, status)
    res.status(HTTP_STATUS.CREATED).json({ message: result });
};

export const updateLoan = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { applicant, amount, status } = req.body;
    const newAmount = Number(amount);

    const result = updateLoanService(id, applicant, newAmount, status);

    if (result === undefined) {
        res.status(HTTP_STATUS.NOT_FOUND).json({ error: `Loan not found` });
    }

    res.status(HTTP_STATUS.OK).json({ message: result });
};

export const deleteLoan = (req: Request, res: Response) => {
    let id = Number(req.params.id);

    if (!isValidId(id)) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Id must be numerical" });
    }

    let result = deleteLoanService(id);
    if (result) {
        res.status(HTTP_STATUS.OK).json({ message: "Loan deleted" });
    }
    else {
        res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Loan not found" });
    }
};

function isValidId(id: number): boolean {
    if (Number.isNaN(id)) {
        return false;
    }
    return true;
}