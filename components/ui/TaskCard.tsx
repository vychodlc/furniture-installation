/**
 * 任务卡片组件
 */

import type { Task } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  variant?: "admin" | "technician";
  onAction?: (taskId: string) => void;
  actionLabel?: string;
}

export function TaskCard({
  task,
  variant = "admin",
  onAction,
  actionLabel = "查看详情",
}: TaskCardProps) {
  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    "in-progress": "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-gray-100 text-gray-800",
  };

  const statusLabels = {
    pending: "待接单",
    "in-progress": "进行中",
    completed: "已完成",
    cancelled: "已取消",
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{task.title}</h3>
          {task.description && (
            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
          )}
          <div className="space-y-1">
            <div className="flex items-center text-xs text-gray-500">
              <svg
                className="w-4 h-4 mr-1 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {task.address}
            </div>
            <div className="flex items-center text-xs text-gray-500">
              <svg
                className="w-4 h-4 mr-1 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {task.time}
            </div>
          </div>
        </div>
        <div className="text-right ml-4">
          <div className="text-xl font-bold text-blue-600">¥{task.price}</div>
          {task.distance && variant === "technician" && (
            <div className="text-xs text-gray-500 mt-1">{task.distance}</div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex gap-2">
          <span
            className={cn(
              "px-2 py-1 text-xs rounded-full font-medium",
              statusColors[task.status]
            )}
          >
            {statusLabels[task.status]}
          </span>
          {task.difficulty && variant === "technician" && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
              {task.difficulty}
            </span>
          )}
        </div>
        {onAction && (
          <button
            onClick={() => onAction(task.id)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            {actionLabel} →
          </button>
        )}
      </div>
    </div>
  );
}
