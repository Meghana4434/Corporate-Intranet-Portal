import { useState } from "react";

function EmployeeDirectory() {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [search, setSearch] = useState("");

  const employees = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Frontend Developer",
      department: "Engineering",
      email: "rahul@company.com",
      phone: "+91 9876543210",
    },
    {
      id: 2,
      name: "Priya Singh",
      role: "HR Executive",
      department: "Human Resources",
      email: "priya@company.com",
      phone: "+91 9876543211",
    },
    {
      id: 3,
      name: "Amit Kumar",
      role: "Marketing Manager",
      department: "Marketing",
      email: "amit@company.com",
      phone: "+91 9876543212",
    },
  ];

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Employee Directory
      </h1>

      <input
        type="text"
        placeholder="Search Employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 rounded w-full md:w-96 mb-6"
      />

      <div className="grid md:grid-cols-3 gap-6">
        {filteredEmployees.map((employee) => (
          <div
            key={employee.id}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h2 className="text-xl font-bold">
              {employee.name}
            </h2>

            <p>{employee.role}</p>

            <button
              onClick={() => setSelectedEmployee(employee)}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
            >
              View Profile
            </button>
          </div>
        ))}
      </div>

      {selectedEmployee && (
        <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
          <h2 className="text-2xl font-bold mb-4">
            Employee Profile
          </h2>

          <p>
            <strong>Name:</strong>{" "}
            {selectedEmployee.name}
          </p>

          <p>
            <strong>Role:</strong>{" "}
            {selectedEmployee.role}
          </p>

          <p>
            <strong>Department:</strong>{" "}
            {selectedEmployee.department}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {selectedEmployee.email}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {selectedEmployee.phone}
          </p>
        </div>
      )}
    </div>
  );
}

export default EmployeeDirectory;