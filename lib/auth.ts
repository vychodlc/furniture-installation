/**
 * 认证相关工具函数
 */

import type { User, UserType } from "./types";

/**
 * 验证用户token
 */
export function verifyToken(token: string): User | null {
  // 这里应该实现真实的 JWT 验证
  // 目前返回模拟数据
  try {
    // 解析token，验证签名等
    // const decoded = jwt.verify(token, process.env.JWT_SECRET!)
    
    return {
      id: "1",
      username: "test_user",
      userType: "admin" as UserType,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    return null;
  }
}

/**
 * 生成用户token
 */
export function generateToken(user: User): string {
  // 这里应该使用 JWT 生成真实的 token
  // const token = jwt.sign({ userId: user.id, userType: user.userType }, process.env.JWT_SECRET!)
  
  return `mock-token-${user.id}-${Date.now()}`;
}

/**
 * 哈希密码
 */
export async function hashPassword(password: string): Promise<string> {
  // 这里应该使用 bcrypt 或其他加密库
  // const hashed = await bcrypt.hash(password, 10)
  
  return `hashed-${password}`;
}

/**
 * 验证密码
 */
export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  // 这里应该使用 bcrypt 验证
  // const isValid = await bcrypt.compare(password, hashedPassword)
  
  return hashedPassword === `hashed-${password}`;
}

/**
 * 从请求中获取用户信息
 */
export function getUserFromRequest(request: Request): User | null {
  const authHeader = request.headers.get("authorization");
  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.substring(7);
  return verifyToken(token);
}
