export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-blue-600 mb-2">156</div>
          <div className="text-gray-600">Total Students</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-green-600 mb-2">12</div>
          <div className="text-gray-600">Active Classes</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-purple-600 mb-2">45</div>
          <div className="text-gray-600">Assignments</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-orange-600 mb-2">8</div>
          <div className="text-gray-600">Teachers</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-medium">Assignment submitted</div>
                <div className="text-sm text-gray-500">John Doe - Mathematics Quiz</div>
              </div>
              <div className="text-sm text-gray-400">2m ago</div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-medium">New assignment created</div>
                <div className="text-sm text-gray-500">Grade 3 - English Reading</div>
              </div>
              <div className="text-sm text-gray-400">1h ago</div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <div className="font-medium">Student enrolled</div>
                <div className="text-sm text-gray-500">Mary Kamau - Grade 1A</div>
              </div>
              <div className="text-sm text-gray-400">3h ago</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Upcoming Deadlines</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <div className="font-medium">Mathematics Assignment</div>
                <div className="text-sm text-gray-500">Grade 2</div>
              </div>
              <div className="text-sm text-red-600 font-medium">Due Today</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <div className="font-medium">Science Project</div>
                <div className="text-sm text-gray-500">Grade 4</div>
              </div>
              <div className="text-sm text-orange-600 font-medium">Due in 2 days</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div>
                <div className="font-medium">Kiswahili Reading</div>
                <div className="text-sm text-gray-500">Grade 1</div>
              </div>
              <div className="text-sm text-gray-600 font-medium">Due in 5 days</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
