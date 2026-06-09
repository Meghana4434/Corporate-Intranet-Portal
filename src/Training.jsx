import { useState } from "react";

function Training() {
  const [message, setMessage] = useState("");

  const courses = [
    {
      id: 1,
      title: "React Fundamentals",
      duration: "10 Hours",
    },
    {
      id: 2,
      title: "Cyber Security Basics",
      duration: "8 Hours",
    },
    {
      id: 3,
      title: "Leadership Skills",
      duration: "12 Hours",
    },
  ];

  const handleEnroll = (courseName) => {
    setMessage(`✅ Successfully enrolled in ${courseName}`);
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Employee Training
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h2 className="text-xl font-bold">
              {course.title}
            </h2>

            <p className="mt-2 text-gray-600">
              Duration: {course.duration}
            </p>

            <button
              onClick={() => handleEnroll(course.title)}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Enroll
            </button>
          </div>
        ))}
      </div>

      {message && (
        <div className="mt-6 bg-green-100 text-green-700 p-4 rounded-lg">
          {message}
        </div>
      )}
    </div>
  );
}

export default Training;