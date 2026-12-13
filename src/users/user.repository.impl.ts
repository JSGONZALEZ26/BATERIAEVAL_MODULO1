import { supabase } from "../config/supabase.js";
import type { User } from "./user.js";
import { UserRepository } from "./user.repository.js";

import { parseUser, type UserRow } from "./userMapper.js";

export class UserRepositoryImpl implements UserRepository {
     private readonly table = "eil_users";

     async getUser(strId: string): Promise<User | null> {

          const { data, error } = await supabase
               .from(this.table)
               .select("*")
               .eq("user_id", strId)
               .maybeSingle();
          if (error) throw error;

          if (!data) return null;

          const user: User = parseUser(data as UserRow);
          return user;
     }
}
