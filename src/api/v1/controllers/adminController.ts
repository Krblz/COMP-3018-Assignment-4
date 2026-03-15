import { Request, Response } from "express";
import {auth} from "../../../config/firebaseConfig";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const setUserClaims = async (req: Request, res: Response) => {
    let userClaimsToset = req.body
    
    await auth.setCustomUserClaims(userClaimsToset.uid, userClaimsToset.claims)

    res.status(HTTP_STATUS.OK);
    return
};