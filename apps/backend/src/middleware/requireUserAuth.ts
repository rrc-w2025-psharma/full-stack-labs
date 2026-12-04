import { getAuth } from "@clerk/express";
import type { RequestHandler } from "express";

export const requireUserAuth: RequestHandler = (req, res, next) => {
    const auth = getAuth(req);

    if (!auth.userId) {
        res.status(401).json({
            message: "Authentication required."
        });
        return;
    }

    next();
};
