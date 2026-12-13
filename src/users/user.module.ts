import { UserController } from "./user.controller.js";
import { UserRepositoryImpl } from "./user.repository.impl.js";
import { userRoutes } from "./user.routes.js";
import { UserService } from "./user.service.js";

export function createUserModule() {
     const repository = new UserRepositoryImpl();
     const service = new UserService(repository);
     const controller = new UserController(service);
     return userRoutes(controller);
}
