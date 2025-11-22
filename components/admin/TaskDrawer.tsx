"use client";

import { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import type { Task } from "@/lib/types";

interface TaskDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "view";
  task?: Task;
}

export default function TaskDrawer({
  isOpen,
  onClose,
  mode,
  task,
}: TaskDrawerProps) {
  // 使用 useMemo 初始化表单数据，避免在 effect 中调用 setState
  const initialFormData = useMemo(() => {
    if (task && mode === "view") {
      return {
        title: task.title,
        description: task.description || "",
        address: task.address,
        time: task.time,
        price: task.price.toString(),
        difficulty: task.difficulty || "简单",
      };
    }
    return {
      title: "",
      description: "",
      address: "",
      time: "",
      price: "",
      difficulty: "简单",
    };
  }, [task, mode]);

  const [formData, setFormData] = useState(initialFormData);

  // 当 initialFormData 变化时同步更新 formData
  useEffect(() => {
    setFormData(initialFormData);
  }, [initialFormData]);

  // 打开侧边栏时禁止背景滚动
  useEffect(() => {
    if (isOpen) {
      // 保存当前滚动位置
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      
      return () => {
        // 恢复滚动
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === "create") {
      console.log("创建任务:", formData);
      alert("任务发布成功！");
      onClose();
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev: typeof formData) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isReadOnly = mode === "view";

  if (!isOpen) return null;

  // 使用 Portal 将侧边栏渲染到 body 根节点，避免受父容器样式影响
  if (typeof window === "undefined") return null;

  return createPortal(
    <>
      {/* 遮罩层 */}
      <div
        className="fixed inset-0 bg-black/30 z-[100] transition-opacity"
        onClick={onClose}
      />

      {/* 侧边栏 - PC端从右侧弹出，移动端从底部弹出 */}
      <div className="fixed md:inset-y-0 md:right-0 bottom-0 left-0 md:left-auto w-full md:max-w-2xl h-[80vh] md:h-full bg-white shadow-xl z-[101] transform transition-transform rounded-t-2xl md:rounded-none">
        <div className="h-full flex flex-col">
          {/* 移动端拖动指示器 */}
          <div className="md:hidden flex justify-center pt-2 pb-1">
            <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
          </div>

          {/* 头部 */}
          <div className="px-4 md:px-6 py-3 md:py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              {mode === "create" ? "发布新任务" : "任务详情"}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* 内容区 */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 任务标题 */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  任务标题 {!isReadOnly && <span className="text-red-500">*</span>}
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required={!isReadOnly}
                  value={formData.title}
                  onChange={handleChange}
                  readOnly={isReadOnly}
                  placeholder={!isReadOnly ? "例如：沙发组装安装" : ""}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    isReadOnly ? "bg-gray-50 cursor-not-allowed" : ""
                  }`}
                />
              </div>

              {/* 任务描述 */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  任务描述
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  readOnly={isReadOnly}
                  rows={4}
                  placeholder={!isReadOnly ? "详细描述任务要求、家具规格等信息..." : ""}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    isReadOnly ? "bg-gray-50 cursor-not-allowed" : ""
                  }`}
                />
              </div>

              {/* 安装地址 */}
              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  安装地址 {!isReadOnly && <span className="text-red-500">*</span>}
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  required={!isReadOnly}
                  value={formData.address}
                  onChange={handleChange}
                  readOnly={isReadOnly}
                  placeholder={!isReadOnly ? "例如：北京市朝阳区建国路88号" : ""}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    isReadOnly ? "bg-gray-50 cursor-not-allowed" : ""
                  }`}
                />
              </div>

              {/* 预约时间 */}
              <div>
                <label
                  htmlFor="time"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  预约时间 {!isReadOnly && <span className="text-red-500">*</span>}
                </label>
                <input
                  type={isReadOnly ? "text" : "datetime-local"}
                  id="time"
                  name="time"
                  required={!isReadOnly}
                  value={formData.time}
                  onChange={handleChange}
                  readOnly={isReadOnly}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    isReadOnly ? "bg-gray-50 cursor-not-allowed" : ""
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* 任务报酬 */}
                <div>
                  <label
                    htmlFor="price"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    任务报酬（元） {!isReadOnly && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type={isReadOnly ? "text" : "number"}
                    id="price"
                    name="price"
                    required={!isReadOnly}
                    min={!isReadOnly ? "0" : undefined}
                    step={!isReadOnly ? "0.01" : undefined}
                    value={formData.price}
                    onChange={handleChange}
                    readOnly={isReadOnly}
                    placeholder={!isReadOnly ? "300" : ""}
                    className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      isReadOnly ? "bg-gray-50 cursor-not-allowed" : ""
                    }`}
                  />
                </div>

                {/* 任务难度 */}
                <div>
                  <label
                    htmlFor="difficulty"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    任务难度
                  </label>
                  <select
                    id="difficulty"
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleChange}
                    disabled={isReadOnly}
                    className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      isReadOnly ? "bg-gray-50 cursor-not-allowed" : ""
                    }`}
                  >
                    <option value="简单">简单</option>
                    <option value="中等">中等</option>
                    <option value="困难">困难</option>
                  </select>
                </div>
              </div>

              {/* 查看模式下显示额外信息 */}
              {isReadOnly && task && (
                <div className="pt-6 border-t border-gray-200 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">任务状态：</span>
                      <span className="ml-2 font-medium">
                        {task.status === "pending" && "待接单"}
                        {task.status === "in-progress" && "进行中"}
                        {task.status === "completed" && "已完成"}
                        {task.status === "cancelled" && "已取消"}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500">创建时间：</span>
                      <span className="ml-2 font-medium">{task.createdAt}</span>
                    </div>
                    {task.distance && (
                      <div>
                        <span className="text-gray-500">距离：</span>
                        <span className="ml-2 font-medium">{task.distance}</span>
                      </div>
                    )}
                    {task.technicianId && (
                      <div>
                        <span className="text-gray-500">师傅ID：</span>
                        <span className="ml-2 font-medium">{task.technicianId}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* 底部操作栏 */}
          <div className="px-4 md:px-6 py-3 md:py-4 border-t border-gray-200 flex justify-end gap-3 md:gap-4">
            <button
              onClick={onClose}
              className="flex-1 md:flex-none px-4 md:px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
            >
              {isReadOnly ? "关闭" : "取消"}
            </button>
            {!isReadOnly && (
              <button
                onClick={handleSubmit}
                className="flex-1 md:flex-none px-4 md:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                发布任务
              </button>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
