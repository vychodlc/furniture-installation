import { NextResponse } from "next/server";

// GET /api/tasks - 获取任务列表
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const userType = searchParams.get("userType"); // 'admin' or 'technician'

  // 模拟数据
  const tasks = [
    {
      id: "1",
      title: "沙发组装安装",
      description: "3人沙发，需要组装和摆放",
      address: "北京市朝阳区建国路88号",
      time: "2025-11-25 14:00",
      price: 300,
      status: "pending", // pending, in-progress, completed
      difficulty: "简单",
      distance: "2.5km",
      createdAt: "2025-11-22 10:00",
    },
  ];

  // 根据状态筛选
  const filteredTasks = status
    ? tasks.filter((task) => task.status === status)
    : tasks;

  return NextResponse.json({
    success: true,
    data: filteredTasks,
    total: filteredTasks.length,
  });
}

// POST /api/tasks - 创建新任务（厂家端）
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 验证必填字段
    const { title, description, address, time, price } = body;
    
    if (!title || !address || !time || !price) {
      return NextResponse.json(
        {
          success: false,
          error: "缺少必填字段",
        },
        { status: 400 }
      );
    }

    // 这里应该保存到数据库
    const newTask = {
      id: Date.now().toString(),
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: newTask,
      message: "任务创建成功",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "创建任务失败",
      },
      { status: 500 }
    );
  }
}
