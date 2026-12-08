export default function CompetencyPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Competency Tracking</h1>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Class Overview</h2>
          <div className="space-y-4">
            {[
              { grade: "Grade 1A", mastered: 78, inProgress: 15, needsSupport: 7 },
              { grade: "Grade 2A", mastered: 82, inProgress: 12, needsSupport: 6 },
              { grade: "Grade 3A", mastered: 75, inProgress: 18, needsSupport: 7 },
            ].map((cls) => (
              <div key={cls.grade} className="p-4 bg-gray-50 rounded">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{cls.grade}</span>
                  <span className="text-sm text-gray-500">{cls.mastered}% Mastered</span>
                </div>
                <div className="flex gap-1 h-2">
                  <div className="bg-green-500 rounded" style={{ width: `${cls.mastered}%` }}></div>
                  <div className="bg-yellow-500 rounded" style={{ width: `${cls.inProgress}%` }}></div>
                  <div className="bg-red-500 rounded" style={{ width: `${cls.needsSupport}%` }}></div>
                </div>
                <div className="flex gap-4 mt-2 text-xs text-gray-600">
                  <span>✓ {cls.mastered}% Mastered</span>
                  <span>◐ {cls.inProgress}% In Progress</span>
                  <span>✗ {cls.needsSupport}% Needs Support</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Students Needing Support</h2>
          <div className="space-y-3">
            {[
              { name: "John Kamau", grade: "Grade 1", gaps: ["Mathematics - Addition", "English - Reading"] },
              { name: "Mary Wanjiku", grade: "Grade 2", gaps: ["Science - Plants"] },
              { name: "David Otieno", grade: "Grade 3", gaps: ["Kiswahili - Writing", "Mathematics - Division"] },
            ].map((student) => (
              <div key={student.name} className="p-3 bg-red-50 border border-red-200 rounded">
                <div className="font-medium text-gray-900">{student.name}</div>
                <div className="text-sm text-gray-500 mb-2">{student.grade}</div>
                <div className="text-sm text-red-700">
                  {student.gaps.map((gap, i) => (
                    <span key={gap}>
                      {i > 0 && ", "}{gap}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold mb-4">Learning Outcomes Progress</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Strand</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Outcome</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Mastered</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">In Progress</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Not Started</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { strand: "Mathematics", outcome: "Numbers and Operations", mastered: 45, inProgress: 30, notStarted: 25 },
                { strand: "English", outcome: "Reading Comprehension", mastered: 52, inProgress: 28, notStarted: 20 },
                { strand: "Science", outcome: "Living Things", mastered: 38, inProgress: 35, notStarted: 27 },
                { strand: "Kiswahili", outcome: "Uandishi", mastered: 40, inProgress: 33, notStarted: 27 },
              ].map((row) => (
                <tr key={row.outcome} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{row.strand}</td>
                  <td className="px-4 py-3 text-gray-600">{row.outcome}</td>
                  <td className="px-4 py-3 text-center text-green-600 font-medium">{row.mastered}%</td>
                  <td className="px-4 py-3 text-center text-yellow-600 font-medium">{row.inProgress}%</td>
                  <td className="px-4 py-3 text-center text-gray-500">{row.notStarted}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
