export default function ClassesPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Classes</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          + Add Class
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { name: "Grade 1A", grade: "Grade 1", students: 32, teacher: "Mary Kamau" },
          { name: "Grade 1B", grade: "Grade 1", students: 28, teacher: "John Otieno" },
          { name: "Grade 2A", grade: "Grade 2", students: 35, teacher: "Sarah Wanjiku" },
          { name: "Grade 2B", grade: "Grade 2", students: 30, teacher: "Peter Mwangi" },
          { name: "Grade 3A", grade: "Grade 3", students: 31, teacher: "Grace Njeri" },
          { name: "Grade 4A", grade: "Grade 4", students: 28, teacher: "David Kipchoge" },
        ].map((cls) => (
          <div key={cls.name} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{cls.name}</h3>
                <p className="text-sm text-gray-500">{cls.grade}</p>
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">Active</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Students:</span>
                <span className="font-medium">{cls.students}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Class Teacher:</span>
                <span className="font-medium">{cls.teacher}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
