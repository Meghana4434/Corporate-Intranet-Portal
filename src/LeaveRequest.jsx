import { useState } from "react";

function LeaveRequest() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Leave Request
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg max-w-lg"
      >
        <input
          type="text"
          placeholder="Employee Name"
          className="w-full p-3 border rounded mb-4"
        />

        <input
          type="date"
          className="w-full p-3 border rounded mb-4"
        />

        <input
          type="date"
          className="w-full p-3 border rounded mb-4"
        />

        <textarea
          placeholder="Reason for Leave"
          className="w-full p-3 border rounded mb-4"
          rows="4"
        />

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Submit Request
        </button>
      </form>

      {submitted && (
        <p className="mt-4 text-green-600">
          ✅ Leave Request Submitted Successfully!
        </p>
      )}
    </div>
  );
}

export default LeaveRequest;