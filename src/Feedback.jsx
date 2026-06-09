import { useState } from "react";

function Feedback() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback Submitted Successfully!");
    setMessage("");
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Employee Feedback
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg max-w-xl"
      >
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded mb-4"
          required
        />

        <textarea
          placeholder="Enter your feedback..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-3 border rounded mb-4"
          rows="5"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
}

export default Feedback;