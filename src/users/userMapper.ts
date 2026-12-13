import type { User } from "./user.js";

export interface UserRow {
     user_id: string;
     user_name: string;
     user_flastname: string;
     user_slastname: string | null;
}

// FROM DATABASE
export function parseUser(row: UserRow): User {
     return {
          strId: row.user_id,
          strName: row.user_name,
          strFLastname: row.user_flastname,
          strSLastname: row.user_slastname,
     };
}

// TO DATABASE

export function mapUserToRow(user: User): UserRow {
     return {
          user_id: user.strId,
          user_name: user.strName,
          user_flastname: user.strFLastname,
          user_slastname: user.strSLastname,
     };
}
