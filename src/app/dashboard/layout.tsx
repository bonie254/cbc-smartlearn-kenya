import { redirect } from "next/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-xl font-bold text-blue-600">CBC SmartLearn</h1>
              <div className="flex gap-4">
                <a href="/dashboard" className="text-gray-600 hover:text-blue-600">Dashboard</a>
                <a href="/dashboard/classes" className="text-gray-600 hover:text-blue-600">Classes</a>
                <a href="/dashboard/assignments" className="text-gray-600 hover:text-blue-600">Assignments</a>
                <a href="/dashboard/students" className="text-gray-600 hover:text-blue-600">Students</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a href="/dashboard/settings" className="text-gray-600 hover:text-blue-600">Settings</a>
              <a href="/auth/logout" className="text-red-600 hover:text-red-700">Logout</a>
            </div>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
