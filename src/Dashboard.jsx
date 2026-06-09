function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">
        Employee Dashboard
      </h1>

      <p className="mt-4 text-gray-600">
        Welcome to the Corporate Intranet Portal.
      </p>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="🔍 Search Portal..."
        className="w-full p-3 border rounded-lg mt-6"
      />

      {/* Statistics */}
      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mt-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Employees</h3>
          <p className="text-3xl font-bold">500</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Projects</h3>
          <p className="text-3xl font-bold">35</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Events</h3>
          <p className="text-3xl font-bold">12</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Awards</h3>
          <p className="text-3xl font-bold">24</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Departments</h3>
          <p className="text-3xl font-bold">4</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-500">Meetings</h3>
          <p className="text-3xl font-bold">8</p>
        </div>
      </div>

      {/* Announcements */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Latest Announcements
        </h2>

        <ul className="space-y-2">
          <li>📢 Quarterly Townhall Meeting</li>
          <li>📢 Hackathon Registration Open</li>
          <li>📢 New Office Inauguration</li>
        </ul>
      </div>

      {/* Upcoming Meetings */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Upcoming Meetings
        </h2>

        <ul className="space-y-2">
          <li>📅 Team Sync Meeting - 15 June 2026</li>
          <li>📅 HR Review Meeting - 18 June 2026</li>
          <li>📅 Project Demo Meeting - 20 June 2026</li>
        </ul>
      </div>

      {/* Company News */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Company News
        </h2>

        <ul className="space-y-2">
          <li>📰 New Hyderabad Branch Opened</li>
          <li>📰 Employee Wellness Program Launched</li>
          <li>📰 Annual Hackathon Winners Announced</li>
        </ul>
      </div>

      {/* Quick Links */}
      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Quick Links
        </h2>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => navigate("/leave")}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Apply Leave
          </button>

          <button
            onClick={() => navigate("/payroll")}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            View Payroll
          </button>

          <button
            onClick={() => navigate("/contacthr")}
            className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
          >
            Contact HR
          </button>

          <button
            onClick={() => navigate("/training")}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            Training Portal
          </button>
        </div>
      </div>
    </div>
  );
}