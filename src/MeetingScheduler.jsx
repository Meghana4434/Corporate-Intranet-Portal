import { useState } from "react";

function MeetingScheduler() {
  const [scheduled, setScheduled] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setScheduled(true);
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Meeting Scheduler
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg max-w-xl"
      >
        <input
          type="text"
          placeholder="Meeting Title"
          className="w-full p-3 border rounded mb-4"
          required
        />

        <input
          type="date"
          className="w-full p-3 border rounded mb-4"
          required
        />

        <input
          type="time"
          className="w-full p-3 border rounded mb-4"
          required
        />

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Schedule Meeting
        </button>
      </form>

      {scheduled && (
        <div className="mt-4 text-green-600 font-semibold">
          ✅ Meeting Scheduled Successfully!
        </div>
      )}
    </div>
  );
}

export default MeetingScheduler;