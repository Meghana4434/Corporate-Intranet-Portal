function News() {
  const news = [
    {
      id: 1,
      title: "New Branch Opened in Hyderabad",
      date: "05 June 2026",
    },
    {
      id: 2,
      title: "Annual Hackathon Winners Announced",
      date: "03 June 2026",
    },
    {
      id: 3,
      title: "Employee Wellness Program Launched",
      date: "01 June 2026",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Company News
      </h1>

      <div className="space-y-4">
        {news.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-xl shadow-lg"
          >
            <h3 className="text-xl font-bold">
              {item.title}
            </h3>

            <p className="text-gray-500 mt-2">
              📅 {item.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default News;