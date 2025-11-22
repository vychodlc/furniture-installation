"use client";

import { usePathname } from "next/navigation";
import type { Metadata } from "next";
import "../globals.css";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* PC端导航栏 */}
      <header className="bg-white shadow-sm">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex">
              <div className="flex flex-shrink-0 items-center">
                <a href="/admin" className="text-xl font-bold text-gray-900 hover:text-gray-700 cursor-pointer">
                  厂家管理平台
                </a>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <a
                  href="/admin/tasks"
                  className={`inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium ${
                    pathname?.startsWith("/admin/tasks")
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  }`}
                >
                  任务管理
                </a>
                {/* <a
                  href="/admin/statistics"
                  className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
                >
                  数据统计
                </a> */}
              </div>
            </div>
            <div className="flex items-center">
              <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                退出登录
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* 主内容区域 */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-4">
        {children}
      </main>
    </div>
  );
}
