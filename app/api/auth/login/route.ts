import { NextResponse } from "next/server";

// POST /api/auth/login - 用户登录
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password, userType } = body;

    // 验证必填字段
    if (!username || !password || !userType) {
      return NextResponse.json(
        {
          success: false,
          error: "缺少必填字段",
        },
        { status: 400 }
      );
    }

    // 这里应该验证用户凭证
    // 模拟登录成功
    const user = {
      id: "1",
      username,
      userType, // 'admin' or 'technician'
      token: "mock-jwt-token-" + Date.now(),
    };

    return NextResponse.json({
      success: true,
      data: user,
      message: "登录成功",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "登录失败",
      },
      { status: 500 }
    );
  }
}
