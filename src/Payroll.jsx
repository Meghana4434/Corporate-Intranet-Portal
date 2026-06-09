function Payroll() {
  const employees = [
    {
      id: 1,
      name: "Rahul Sharma",
      salary: "₹50,000",
    },
    {
      id: 2,
      name: "Priya Singh",
      salary: "₹45,000",
    },
    {
      id: 3,
      name: "Amit Kumar",
      salary: "₹60,000",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Payroll Management
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Employee</th>
              <th className="p-3 text-left">Salary</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id} className="border-b">
                <td className="p-3">{employee.id}</td>
                <td className="p-3">{employee.name}</td>
                <td className="p-3 text-green-600 font-bold">
                  {employee.salary}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payroll;