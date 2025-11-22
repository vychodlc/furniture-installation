import { NextResponse } from "next/server";

// GET /api/tasks/:id - 获取任务详情
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // 模拟数据
  const task = {
    id,
    title: "沙发组装安装",
    description: "3人沙发，需要组装和摆放",
    address: "北京市朝阳区建国路88号",
    time: "2025-11-25 14:00",
    price: 300,
    status: "pending",
    difficulty: "简单",
    distance: "2.5km",
    createdAt: "2025-11-22 10:00",
  };

  return NextResponse.json({
    success: true,
    data: task,
  });
}

// PATCH /api/tasks/:id - 更新任务状态
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // 这里应该更新数据库
    const updatedTask = {
      id,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: updatedTask,
      message: "任务更新成功",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "更新任务失败",
      },
      { status: 500 }
    );
  }
}

// DELETE /api/tasks/:id - 删除任务
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // 这里应该从数据库删除
    return NextResponse.json({
      success: true,
      message: "任务删除成功",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "删除任务失败",
      },
      { status: 500 }
    );
  }
}
