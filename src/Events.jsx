function Events() {
  const events = [
    {
      id: 1,
      title: "Hackathon",
      date: "15 June 2026",
    },
    {
      id: 2,
      title: "Sports Day",
      date: "20 June 2026",
    },
    {
      id: 3,
      title: "Annual Day",
      date: "10 July 2026",
    },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Upcoming Events
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h2 className="text-xl font-bold">
              {event.title}
            </h2>

            <p className="text-gray-600 mt-2">
              📅 {event.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;