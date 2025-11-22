export default function AvailableTasksPage() {
  const tasks = [
    {
      id: 1,
      title: "沙发组装安装",
      address: "北京市朝阳区建国路88号",
      time: "2025-11-25 14:00",
      price: 300,
      distance: "2.5km",
      difficulty: "简单",
    },
    {
      id: 2,
      title: "衣柜安装",
      address: "北京市海淀区中关村大街1号",
      time: "2025-11-26 10:00",
      price: 500,
      distance: "5.8km",
      difficulty: "中等",
    },
  ];

  return (
    <div className="p-4 space-y-4">
      {/* 筛选栏 */}
      <div className="bg-white rounded-lg p-3 shadow-sm">
        <div className="flex gap-2 overflow-x-auto">
          <button className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-full whitespace-nowrap">
            全部
          </button>
          <button className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full whitespace-nowrap">
            附近
          </button>
          <button className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full whitespace-nowrap">
            高价优先
          </button>
          <button className="px-4 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full whitespace-nowrap">
            紧急任务
          </button>
        </div>
      </div>

      {/* 任务列表 */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{task.title}</h3>
                <div className="flex items-center text-xs text-gray-500 mb-1">
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {task.address}
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {task.time}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-blue-600">¥{task.price}</div>
                <div className="text-xs text-gray-500 mt-1">{task.distance}</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded">
                  {task.difficulty}
                </span>
              </div>
              <button className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
                立即接单
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 空状态（当没有任务时显示） */}
      {tasks.length === 0 && (
        <div className="bg-white rounded-lg p-12 text-center">
          <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3 className="mt-4 text-base font-medium text-gray-900">暂无可接任务</h3>
          <p className="mt-2 text-sm text-gray-500">请稍后再来查看</p>
        </div>
      )}
    </div>
  );
}
