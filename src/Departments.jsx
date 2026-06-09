function Departments() {
  const departments = [
    {
      id: 1,
      name: "Engineering",
      employees: 120,
    },
    {
      id: 2,
      name: "Human Resources",
      employees: 25,
    },
    {
      id: 3,
      name: "Marketing",
      employees: 40,
    },
    {
      id: 4,
      name: "Finance",
      employees: 30,
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Departments
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h2 className="text-2xl font-bold">
              {dept.name}
            </h2>

            <p className="mt-2 text-gray-600">
              Employees: {dept.employees}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Departments;