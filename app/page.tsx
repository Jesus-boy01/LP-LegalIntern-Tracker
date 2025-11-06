import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <nav className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">LT</span>
            </div>
            <span className="ml-2 text-xl font-semibold text-gray-900">LegalIntern Tracker</span>
          </div>
          <Link
            href="/dashboard"
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Enter Dashboard
          </Link>
        </nav>

        {/* Hero Section */}
        <div className="text-center py-16">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-6xl">
            Streamline Your
            <span className="text-blue-600"> Internship Program</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            A modern platform for law firms to manage intern tasks, track progress, and provide meaningful mentorship—all in one place.
          </p>
          <div className="mt-10">
            <Link
              href="/dashboard"
              className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto">
              <span className="text-blue-600 font-bold">✓</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold">Task Management</h3>
            <p className="mt-2 text-gray-600">Assign, track, and manage intern tasks with deadlines and priorities.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto">
              <span className="text-green-600 font-bold">🔄</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold">Progress Tracking</h3>
            <p className="mt-2 text-gray-600">Real-time updates on intern progress and automatic status reporting.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto">
              <span className="text-purple-600 font-bold">💬</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold">Feedback System</h3>
            <p className="mt-2 text-gray-600">Streamlined feedback and approval process for submitted work.</p>
          </div>
        </div>
      </div>
    </div>
  );
}