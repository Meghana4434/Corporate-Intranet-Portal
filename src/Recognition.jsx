function Recognition() {
  const awards = [
    {
      id: 1,
      name: "Rahul Sharma",
      award: "Employee of the Month",
      icon: "🏆",
    },
    {
      id: 2,
      name: "Priya Singh",
      award: "Best Team Contributor",
      icon: "🌟",
    },
    {
      id: 3,
      name: "Amit Kumar",
      award: "Innovation Award",
      icon: "🚀",
    },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Recognition Wall
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {awards.map((award) => (
          <div
            key={award.id}
            className="bg-white p-6 rounded-xl shadow-lg text-center"
          >
            <div className="text-5xl mb-4">
              {award.icon}
            </div>

            <h2 className="text-xl font-bold">
              {award.name}
            </h2>

            <p className="text-gray-600 mt-2">
              {award.award}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recognition;