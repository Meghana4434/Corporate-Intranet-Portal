import { useState } from "react";

function ContactHR() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Contact HR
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

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded mb-4"
          required
        />

        <textarea
          placeholder="Enter your query..."
          className="w-full p-3 border rounded mb-4"
          rows="5"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Send Message
        </button>
      </form>

      {submitted && (
        <div className="mt-4 text-green-600 font-semibold">
          ✅ Message Sent Successfully!
        </div>
      )}
    </div>
  );
}

export default ContactHR;