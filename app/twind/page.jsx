export default function TailwindPage() {
  return (
    <main className="min-h-screen bg-gray-900 px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Tailwind Dashboard
          </h1>

          <p className="mt-2 text-gray-400">
            A responsive dashboard built using Tailwind CSS.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {/* Users */}
          <div className="rounded-xl bg-gray-800 p-6 shadow-lg">
            <p className="text-sm text-gray-400">
              Total Users
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              1,250
            </h2>

            <p className="mt-2 text-green-400">
              +12% this month
            </p>
          </div>

          {/* Orders */}
          <div className="rounded-xl bg-gray-800 p-6 shadow-lg">
            <p className="text-sm text-gray-400">
              Orders
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              856
            </h2>

            <p className="mt-2 text-green-400">
              +8% this month
            </p>
          </div>

          {/* Revenue */}
          <div className="rounded-xl bg-gray-800 p-6 shadow-lg">
            <p className="text-sm text-gray-400">
              Revenue
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              $24K
            </h2>

            <p className="mt-2 text-green-400">
              +15% this month
            </p>
          </div>

        </div>

        {/* Recent Activity */}
        <div className="mt-8 rounded-xl bg-gray-800 p-6 shadow-lg">
          <h2 className="text-xl font-semibold">
            Recent Activity
          </h2>

          <p className="mt-2 text-gray-400">
            You have 5 new orders and 12 new users today.
          </p>

          <button className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 font-medium transition hover:bg-blue-700">
            View Activity
          </button>
        </div>

      </div>
    </main>
  );
}