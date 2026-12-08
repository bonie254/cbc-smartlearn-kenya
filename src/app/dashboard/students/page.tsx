export default function StudentsPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Students</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          + Add Student
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Admission No</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guardian</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[
              { name: "John Kamau", admission: "ADM001", grade: "Grade 1", class: "1A", guardian: "Mary Kamau", status: "Active" },
              { name: "Mary Wanjiku", admission: "ADM002", grade: "Grade 1", class: "1A", guardian: "Peter Wanjiku", status: "Active" },
              { name: "David Otieno", admission: "ADM003", grade: "Grade 2", class: "2A", guardian: "Grace Otieno", status: "Active" },
              { name: "Sarah Njeri", admission: "ADM004", grade: "Grade 2", class: "2B", guardian: "James Njeri", status: "Active" },
              { name: "Peter Mwangi", admission: "ADM005", grade: "Grade 3", class: "3A", guardian: "Hannah Mwangi", status: "Active" },
              { name: "Grace Kipchoge", admission: "ADM006", grade: "Grade 4", class: "4A", guardian: "Samuel Kipchoge", status: "Active" },
            ].map((student) => (
              <tr key={student.admission} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">{student.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.admission}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.grade}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.class}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{student.guardian}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                    {student.status}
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
