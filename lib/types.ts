/**
 * 类型定义
 */

// 任务状态
export type TaskStatus = "pending" | "in-progress" | "completed" | "cancelled";

// 用户类型
export type UserType = "admin" | "technician";

// 任务难度
export type TaskDifficulty = "简单" | "中等" | "困难";

// 任务接口
export interface Task {
  id: string;
  title: string;
  description?: string;
  address: string;
  time: string;
  price: number;
  status: TaskStatus;
  difficulty?: TaskDifficulty;
  distance?: string;
  createdAt: string;
  updatedAt?: string;
  technicianId?: string;
  manufacturerId?: string;
}

// 用户接口
export interface User {
  id: string;
  username: string;
  userType: UserType;
  email?: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

// API 响应接口
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  total?: number;
}
