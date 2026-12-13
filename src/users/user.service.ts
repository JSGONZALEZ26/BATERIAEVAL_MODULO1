import { User } from "./user.js";
import { UserRepository } from "./user.repository.js";
import { AppError } from "../utils/app-error.js";

export class UserService {
     constructor(
          private readonly repository: UserRepository,
     ) {}

     async getUser(strId: string): Promise<User | null> {

          if (!strId?.trim()) {
               throw new AppError("User ID is required", 400);
          }
          return this.repository.getUser(strId);
     }
}
