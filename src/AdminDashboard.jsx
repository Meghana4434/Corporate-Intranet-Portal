function AdminDashboard() {
  const stats = [
    {
      title: "Total Employees",
      value: "500",
    },
    {
      title: "Projects",
      value: "35",
    },
    {
      title: "Events",
      value: "12",
    },
    {
      title: "Announcements",
      value: "20",
    },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h3 className="text-gray-500">
              {item.title}
            </h3>

            <p className="text-3xl font-bold mt-2">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Recent Activities
        </h2>

        <ul className="space-y-2">
          <li>✅ New employee added</li>
          <li>✅ Hackathon event created</li>
          <li>✅ Announcement published</li>
          <li>✅ Employee recognition updated</li>
        </ul>
      </div>
    </div>
  );
}

export default AdminDashboard;