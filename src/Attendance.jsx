function Attendance() {
  const attendance = [
    {
      id: 1,
      name: "Rahul Sharma",
      status: "Present",
    },
    {
      id: 2,
      name: "Priya Singh",
      status: "Present",
    },
    {
      id: 3,
      name: "Amit Kumar",
      status: "Absent",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Attendance
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-3">ID</th>
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((employee) => (
              <tr key={employee.id} className="border-b">
                <td className="p-3">{employee.id}</td>
                <td className="p-3">{employee.name}</td>
                <td className="p-3">
                  {employee.status === "Present" ? (
                    <span className="text-green-600 font-semibold">
                      ✅ Present
                    </span>
                  ) : (
                    <span className="text-red-600 font-semibold">
                      ❌ Absent
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;