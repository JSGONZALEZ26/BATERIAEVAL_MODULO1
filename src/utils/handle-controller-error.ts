
import type { Response } from "express";
import { AppError } from "./app-error.js";

export function handleControllerError(
    res: Response,
    error: unknown
): void {
    if (res.headersSent) {
        return;
    }

    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
        return;
    }

    console.error("Unexpected controller error:", error);

    res.status(500).json({
        success: false,
        message: "Internal server error",
    });
}
