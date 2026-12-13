import type { Request, Response } from "express";
import { AppError } from "../utils/app-error.js";
import { handleControllerError } from "../utils/handle-controller-error.js";

import { UserService } from "./user.service.js";

export class UserController {
     constructor(
          private readonly service: UserService,
     ) {}

     getUser = async (req: Request, res: Response): Promise<void> => {
          try {
               const { strId } = req.body ?? {};

               if (!strId) {
                    return handleControllerError(
                         res,
                         new AppError("User ID is required", 400),
                    );
               }

               var user = await this.service.getUser(strId);
               //console.log(user);
               if (user) {
                    res.json({
                         success: true,
                         message: "User found",
                         data: user,
                    });
                    return;
               } else {
                    return handleControllerError(
                         res,
                         new AppError("User not found", 404),
                    );
               }
          } catch (error) {
               return handleControllerError(res, Error);
          }
     };
}
