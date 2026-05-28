export interface User {
  _id: string;
  name: string;
  lastname: string;
  email: string;
  rol: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}
