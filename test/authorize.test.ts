import { Request, Response } from "express";
import isAuthorized from "../src/api/v1/middleware/authorize";
import { AuthorizationError } from "../src/api/v1/errors/errors";

describe("isAuthorized middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let nextFunction: jest.Mock;

    beforeEach(() => {
        mockRequest = { params: {} };
        mockResponse = { locals: {} };
        nextFunction = jest.fn();
    });

    // Success case - correct role
    it("should call next() when user has required role", () => {
        mockResponse.locals = { uid: "user123", role: "admin" };
        const middleware = isAuthorized({ hasRole: ["admin", "manager"] });

        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction).toHaveBeenCalledWith();
    });

    // Edge case 1 - wrong role
    it("should pass AuthorizationError when user has insufficient role", () => {
        mockResponse.locals = { uid: "user123", role: "officer" };
        const middleware = isAuthorized({ hasRole: ["admin"] });

        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction).toHaveBeenCalledWith(expect.any(AuthorizationError));
        const error = nextFunction.mock.calls[0][0];
        expect(error.message).toBe("Forbidden: Insufficient role");
        expect(error.code).toBe("INSUFFICIENT_ROLE");
        expect(error.statusCode).toBe(403);
    });

    // Edge case 2 - missing role
    it("should pass AuthorizationError when role is missing", () => {
        mockResponse.locals = { uid: "user123" };
        const middleware = isAuthorized({ hasRole: ["admin"] });

        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction).toHaveBeenCalledWith(expect.any(AuthorizationError));
        const error = nextFunction.mock.calls[0][0];
        expect(error.message).toBe("Forbidden: No role found");
        expect(error.code).toBe("ROLE_NOT_FOUND");
        expect(error.statusCode).toBe(403);
    });

    // Edge case 3 - allowSameUser true
    it("should call next() when same user and allowSameUser is true", () => {
        mockRequest.params = { id: "user123" };
        mockResponse.locals = { uid: "user123", role: "officer" };
        const middleware = isAuthorized({ hasRole: ["admin"], allowSameUser: true });

        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction).toHaveBeenCalledWith();
    });

    // Edge case 4 - allowSameUser false
    it("should pass AuthorizationError when allowSameUser is false", () => {
        mockRequest.params = { id: "user123" };
        mockResponse.locals = { uid: "user123", role: "officer" };
        const middleware = isAuthorized({ hasRole: ["admin"], allowSameUser: false });

        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction).toHaveBeenCalledWith(expect.any(AuthorizationError));
    });
});