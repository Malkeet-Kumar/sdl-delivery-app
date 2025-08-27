import { Role } from "./Role";

export type User = {
  username: string;
  avatar: string;
  email: string;
  role: Role;
};
