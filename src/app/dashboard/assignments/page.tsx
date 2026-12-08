export default function AssignmentsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          + Create Assignment
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deadline</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[
              { title: "Mathematics Quiz - Addition", grade: "Grade 1", subject: "Mathematics", deadline: "2024-12-10", status: "Active" },
              { title: "English Reading Comprehension", grade: "Grade 2", subject: "English", deadline: "2024-12-12", status: "Active" },
              { title: "Science Project - Plants", grade: "Grade 3", subject: "Science", deadline: "2024-12-15", status: "Draft" },
              { title: "Kiswahili Writing Exercise", grade: "Grade 1", subject: "Kiswahili", deadline: "2024-12-08", status: "Closed" },
              { title: "Social Studies - Community", grade: "Grade 4", subject: "Social Studies", deadline: "2024-12-18", status: "Active" },
            ].map((assignment) => (
              <tr key={assignment.title} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">{assignment.title}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.grade}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.subject}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{assignment.deadline}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded ${
                    assignment.status === "Active" ? "bg-green-100 text-green-700" :
                    assignment.status === "Draft" ? "bg-yellow-100 text-yellow-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {assignment.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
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
