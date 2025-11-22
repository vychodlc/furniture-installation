"use client";

import { useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getPaginatedTasks, getTaskStats } from "@/mock/mockTasks";
import type { Task, TaskStatus } from "@/lib/types";
import TaskDrawer from "@/components/admin/TaskDrawer";

export default function TasksPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 从 URL 获取当前状态、页码和搜索关键词
  const activeTab = (searchParams.get("status") as TaskStatus | "all") || "all";
  const currentPage = parseInt(searchParams.get("page") || "1");
  const searchKeyword = searchParams.get("keyword") || "";
  const [keyword, setKeyword] = useState(searchKeyword);
  const pageSize = 5;
  const stats = getTaskStats();

  // 侧边栏状态
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<"create" | "view">("create");
  const [selectedTask, setSelectedTask] = useState<Task | undefined>(undefined);

  // 使用 useMemo 获取分页数据
  const { data: tasks, pagination } = useMemo(() => {
    const status = activeTab === "all" ? undefined : activeTab;
    return getPaginatedTasks(currentPage, pageSize, status, searchKeyword);
  }, [activeTab, currentPage, searchKeyword]);

  // 切换标签时更新 URL
  const handleTabChange = (tab: TaskStatus | "all") => {
    const params = new URLSearchParams();
    if (tab !== "all") {
      params.set("status", tab);
    }
    if (searchKeyword) {
      params.set("keyword", searchKeyword);
    }
    params.set("page", "1");
    router.push(`/admin/tasks?${params.toString()}`);
  };

  // 切换页码时更新 URL
  const handlePageChange = (page: number) => {
    const params = new URLSearchParams();
    if (activeTab !== "all") {
      params.set("status", activeTab);
    }
    if (searchKeyword) {
      params.set("keyword", searchKeyword);
    }
    params.set("page", page.toString());
    router.push(`/admin/tasks?${params.toString()}`);
  };

  // 搜索功能
  const handleSearch = () => {
    const params = new URLSearchParams();
    if (activeTab !== "all") {
      params.set("status", activeTab);
    }
    if (keyword.trim()) {
      params.set("keyword", keyword.trim());
    }
    params.set("page", "1");
    router.push(`/admin/tasks?${params.toString()}`);
  };

  // 清空搜索
  const handleClearSearch = () => {
    setKeyword("");
    router.push("/admin/tasks?page=1");
  };

  // 键盘事件
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // 打开发布任务侧边栏
  const handleOpenCreateDrawer = () => {
    setDrawerMode("create");
    setSelectedTask(undefined);
    setIsDrawerOpen(true);
  };

  // 打开查看详情侧边栏
  const handleOpenViewDrawer = (task: Task) => {
    setDrawerMode("view");
    setSelectedTask(task);
    setIsDrawerOpen(true);
  };

  // 关闭侧边栏
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const getStatusColor = (status: TaskStatus) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      "in-progress": "bg-blue-100 text-blue-800",
      completed: "bg-green-100 text-green-800",
      cancelled: "bg-gray-100 text-gray-800",
    };
    return colors[status];
  };

  const getStatusLabel = (status: TaskStatus) => {
    const labels = {
      pending: "待接单",
      "in-progress": "进行中",
      completed: "已完成",
      cancelled: "已取消",
    };
    return labels[status];
  };
  return (
    <div className="space-y-6">
      {/* 筛选和操作栏 */}
      <div className="bg-white rounded-lg shadow-sm px-4 md:px-6 py-4">
        {/* 移动端：两行布局，PC端：单行布局 */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* 第一行/左侧：搜索框和发布按钮 */}
          <div className="flex items-center justify-between md:justify-start gap-3 order-1">
            {/* 搜索区域 */}
            <div className="flex items-center gap-2 flex-1 md:flex-initial">
              {/* 搜索输入框容器 */}
              <div className="relative flex-1 md:w-64">
                <input
                  type="text"
                  placeholder="搜索任务标题、地址..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-3 md:px-4 py-2 pr-8 md:pr-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                {/* 移动端内部清空按钮 */}
                {keyword && (
                  <button
                    onClick={handleClearSearch}
                    className="md:hidden absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <button 
                onClick={handleSearch}
                className="px-4 md:px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium whitespace-nowrap"
              >
                搜索
              </button>
              {/* PC端清空按钮 */}
              {searchKeyword && (
                <button 
                  onClick={handleClearSearch}
                  className="hidden md:block px-6 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-sm font-medium whitespace-nowrap"
                >
                  清空
                </button>
              )}
            </div>

            {/* 发布按钮 */}
            <button
              onClick={handleOpenCreateDrawer}
              className="inline-flex items-center px-3 md:px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 whitespace-nowrap"
            >
              <span className="hidden sm:inline">+ 发布</span>
              <span className="sm:hidden">+</span>
            </button>
          </div>

          {/* 第二行/右侧：筛选标签 */}
          <nav className="flex justify-between md:justify-start md:space-x-6 overflow-x-auto order-2 md:order-none md:flex-1">
            <button
              onClick={() => handleTabChange("all")}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex flex-col md:flex-row md:items-center ${
                activeTab === "all"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              全部 <span className="md:ml-1 text-xs">({stats.total})</span>
            </button>
            <button
              onClick={() => handleTabChange("pending")}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex flex-col md:flex-row md:items-center ${
                activeTab === "pending"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              待接单 <span className="md:ml-1 text-xs">({stats.pending})</span>
            </button>
            <button
              onClick={() => handleTabChange("in-progress")}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex flex-col md:flex-row md:items-center ${
                activeTab === "in-progress"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              进行中 <span className="md:ml-1 text-xs">({stats.inProgress})</span>
            </button>
            <button
              onClick={() => handleTabChange("completed")}
              className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex flex-col md:flex-row md:items-center ${
                activeTab === "completed"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              已完成 <span className="md:ml-1 text-xs">({stats.completed})</span>
            </button>
          </nav>
        </div>
      </div>

      {/* 任务列表 */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        {tasks.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {tasks.map((task) => (
              <li key={task.id}>
                <div className="px-3 py-3 sm:px-6 sm:py-4 hover:bg-gray-50">
                  {/* 移动端：垂直布局，PC端：水平布局 */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      {/* 标题 */}
                      <p className="text-sm sm:text-base font-medium text-blue-600 truncate">
                        {task.title}
                      </p>
                      
                      {/* 描述 - 移动端隐藏 */}
                      {task.description && (
                        <p className="hidden sm:block mt-1 text-sm text-gray-600 line-clamp-2">
                          {task.description}
                        </p>
                      )}
                      
                      {/* 信息区域 */}
                      <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4">
                        {/* 移动端：第一行 */}
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="flex items-center text-xs sm:text-sm text-gray-500">
                            <svg
                              className="flex-shrink-0 mr-1 h-4 w-4 sm:h-5 sm:w-5 text-gray-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            {task.time}
                          </div>
                          <div className="flex items-center text-xs sm:text-sm font-medium text-gray-900">
                            <svg
                              className="flex-shrink-0 mr-1 h-4 w-4 sm:h-5 sm:w-5 text-gray-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            ¥{task.price}
                          </div>
                        </div>
                        
                        {/* 移动端：第二行 */}
                        <div className="flex items-center text-xs sm:text-sm text-gray-500">
                          <svg
                            className="flex-shrink-0 mr-1 h-4 w-4 sm:h-5 sm:w-5 text-gray-400"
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
                          <span className="truncate">{task.address}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* 右侧操作区 - 移动端与PC端不同布局 */}
                    <div className="flex items-center justify-between sm:justify-end sm:flex-shrink-0 sm:ml-5 gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                            task.status
                          )}`}
                        >
                          {getStatusLabel(task.status)}
                        </span>
                        {task.difficulty && (
                          <span className="px-2 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                            {task.difficulty}
                          </span>
                        )}
                      </div>
                      <button 
                        onClick={() => handleOpenViewDrawer(task)}
                        className="text-xs sm:text-sm text-blue-600 hover:text-blue-500 font-medium whitespace-nowrap"
                      >
                        查看 <span className="hidden sm:inline">详情</span>
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="px-4 py-12 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              暂无
              {activeTab !== "all"
                ? getStatusLabel(activeTab as TaskStatus)
                : ""}
              任务
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {activeTab === "all"
                ? "开始发布您的第一个安装任务吧"
                : "切换其他标签查看任务"}
            </p>
            {activeTab === "all" && (
              <div className="mt-6">
                <button
                  onClick={handleOpenCreateDrawer}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  + 发布新任务
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 分页组件 */}
      {pagination.totalPages > 1 && (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 rounded-b-lg">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={!pagination.hasPrevPage}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              上一页
            </button>
            <button
              onClick={() =>
                handlePageChange(
                  Math.min(pagination.totalPages, currentPage + 1)
                )
              }
              disabled={!pagination.hasNextPage}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              下一页
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                显示{" "}
                <span className="font-medium">
                  {(currentPage - 1) * pageSize + 1}
                </span>{" "}
                到{" "}
                <span className="font-medium">
                  {Math.min(currentPage * pageSize, pagination.totalItems)}
                </span>{" "}
                条，共{" "}
                <span className="font-medium">{pagination.totalItems}</span> 条
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                <button
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={!pagination.hasPrevPage}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                {/* 页码按钮 */}
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    // 显示当前页、前后各一页、第一页和最后一页
                    return (
                      page === 1 ||
                      page === pagination.totalPages ||
                      Math.abs(page - currentPage) <= 1
                    );
                  })
                  .map((page, index, array) => {
                    // 如果不连续，显示省略号
                    const showEllipsis =
                      index > 0 && page - array[index - 1] > 1;
                    return (
                      <div key={page} className="inline-flex">
                        {showEllipsis && (
                          <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                            ...
                          </span>
                        )}
                        <button
                          onClick={() => handlePageChange(page)}
                          className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                            page === currentPage
                              ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                              : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </button>
                      </div>
                    );
                  })}

                <button
                  onClick={() =>
                    handlePageChange(
                      Math.min(pagination.totalPages, currentPage + 1)
                    )
                  }
                  disabled={!pagination.hasNextPage}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* 侧边栏 */}
      <TaskDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        mode={drawerMode}
        task={selectedTask}
      />
    </div>
  );
}
