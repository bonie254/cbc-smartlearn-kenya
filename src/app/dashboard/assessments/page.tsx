export default function AssessmentsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Assessments</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          + Create Assessment
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-blue-600 mb-2">12</div>
          <div className="text-gray-600">Total Assessments</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-green-600 mb-2">8</div>
          <div className="text-gray-600">Active</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-purple-600 mb-2">156</div>
          <div className="text-gray-600">Total Attempts</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scheduled</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[
              { title: "Mathematics End of Term", grade: "Grade 1", type: "Summative", scheduled: "2024-12-15", status: "Scheduled" },
              { title: "English Reading Test", grade: "Grade 2", type: "Formative", scheduled: "2024-12-10", status: "In Progress" },
              { title: "Science Quiz", grade: "Grade 3", type: "Formative", scheduled: "2024-12-08", status: "Completed" },
              { title: "Kiswahili Assessment", grade: "Grade 1", type: "Diagnostic", scheduled: "2024-12-20", status: "Scheduled" },
              { title: "Social Studies Project", grade: "Grade 4", type: "Summative", scheduled: "2024-12-18", status: "Draft" },
            ].map((assessment) => (
              <tr key={assessment.title} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">{assessment.title}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assessment.grade}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assessment.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assessment.scheduled}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded ${
                    assessment.status === "Completed" ? "bg-green-100 text-green-700" :
                    assessment.status === "In Progress" ? "bg-blue-100 text-blue-700" :
                    assessment.status === "Scheduled" ? "bg-yellow-100 text-yellow-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {assessment.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-blue-600 hover:text-blue-700 mr-3">View</button>
                  <button className="text-blue-600 hover:text-blue-700 mr-3">Edit</button>
                  <button className="text-red-600 hover:text-red-700">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
