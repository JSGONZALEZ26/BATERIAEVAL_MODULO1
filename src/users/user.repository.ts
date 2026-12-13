import type { User } from "./user.js";

export interface UserRepository {
     getUser(strId: string): Promise<User | null>;
}
