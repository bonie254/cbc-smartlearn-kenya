import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            CBC SmartLearn Kenya
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            AI-Powered Competency-Based Learning and School Management Platform for Kenyan Primary Schools
          </p>
          
          <div className="flex gap-4 justify-center mb-12">
            <Link
              href="/auth/login"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Register School
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl mb-3">📚</div>
              <h3 className="font-semibold text-lg mb-2">CBC Curriculum</h3>
              <p className="text-gray-600 text-sm">
                Complete digitization of the Kenyan Competency-Based Curriculum for Grades 1-5
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl mb-3">👨‍🏫</div>
              <h3 className="font-semibold text-lg mb-2">Teacher Tools</h3>
              <p className="text-gray-600 text-sm">
                Create assignments, track progress, and provide personalized feedback
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-semibold text-lg mb-2">Competency Tracking</h3>
              <p className="text-gray-600 text-sm">
                Monitor learning outcomes and identify students needing support
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
