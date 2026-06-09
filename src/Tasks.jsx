function Tasks() {
  const tasks = [
    {
      id: 1,
      title: "Develop Dashboard UI",
      status: "Completed",
    },
    {
      id: 2,
      title: "Update Employee Records",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Prepare Monthly Report",
      status: "Pending",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Employee Tasks
      </h1>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-5 rounded-xl shadow-lg"
          >
            <h3 className="font-bold text-lg">
              {task.title}
            </h3>

            <p className="mt-2">
              Status:{" "}
              <span className="font-semibold">
                {task.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;