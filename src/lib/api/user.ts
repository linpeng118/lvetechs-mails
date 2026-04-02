import { http } from './request';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

// 用户登录
export const login = (data: LoginParams) => {
  return http.post<LoginResponse>('/auth/login', data);
};

// 获取用户信息
export const getUserInfo = () => {
  return http.get<User>('/auth/userinfo');
};

// 用户登出
export const logout = () => {
  return http.post('/auth/logout');
};

// 获取用户列表
export const getUserList = (params?: { page?: number; pageSize?: number }) => {
  return http.get<{ list: User[]; total: number }>('/users', { params });
};
