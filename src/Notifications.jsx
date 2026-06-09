function Notifications() {
  const notifications = [
    {
      id: 1,
      message: "Quarterly Townhall Meeting scheduled for Friday",
    },
    {
      id: 2,
      message: "Hackathon Registration closes tomorrow",
    },
    {
      id: 3,
      message: "New HR Policy has been published",
    },
    {
      id: 4,
      message: "Project Review Meeting at 3 PM",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Notifications
      </h1>

      <div className="space-y-4">
        {notifications.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow-lg"
          >
            🔔 {item.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notifications;