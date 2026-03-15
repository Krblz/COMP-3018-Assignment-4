/**
 * Loan Properties Interface
 */
export interface Loans {
    id: number;
    applicant: string;
    amount: number;
    status: string;
    createdAt: string;
}

/**
 * Loan List
 */
export const loanList: Loans[] = [
    {
        "id": 1,
        "applicant": "John Smith",
        "amount": 50000,
        "status": "pending",
        "createdAt": "2025-01-10T10:00:00.000Z"
    },
    {
        "id": 2,
        "applicant": "Sarah Johnson",
        "amount": 150000,
        "status": "under_review",
        "createdAt": "2025-01-08T10:00:00.000Z"
    },
    {
        "id": 3,
        "applicant": "Michael Chen",
        "amount": 500000,
        "status": "pending",
        "createdAt": "2025-01-05T10:00:00.000Z"
    },
    {
        "id": 4,
        "applicant": "Emily Williams",
        "amount": 1000000,
        "status": "flagged",
        "createdAt": "2025-01-03T10:00:00.000Z"
    }
]


export const getAllLoansService = (): Loans[] => {
    return loanList;
};

export const getLoanService = (id: number): Loans | null => {
    return loanList.find(loan => loan.id === id) || null;
};

export const createLoanService = (
        applicant: string,
        amount: number,
        status: string
    ): Loans => {
    let id = loanList.length + 1;
    let createdAt = new Date().toISOString();
    
    if (status == undefined || null ) status = "pending";

    const newLoan: Loans = {
        id: id,
        applicant: applicant,
        amount: amount,        
        status: status,
        createdAt: createdAt,
    }
    loanList.push(newLoan)
    return newLoan;
};

export const updateLoanService = (
        id: number,
        applicant: string,
        amount?: number,
        status?: string
    ): Loans | undefined => {
    let loan = loanList.find(x => x.id === id);

    if (!loan) {
        return undefined;
    }

    if (applicant !== undefined) loan.applicant = applicant;
    if (amount !== undefined) loan.amount = amount;
    if (status !== undefined) loan.status = status;
    
    return loan;
};

export const deleteLoanService = (id: number): boolean => {
    let loanToDelete = loanList.findIndex(x => x.id === id);

    if (loanToDelete === -1) {
        return false;
    }

    loanList.splice(loanToDelete, 1)
    return true;
}