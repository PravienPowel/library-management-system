import { useState } from "react";

function SpaceBookingPage() {
  // one state object holds every field of the form
  const [form, setForm] = useState({
    spaceId: "",
    date: "",
    startTime: "",
    endTime: "",
  });
  const [message, setMessage] = useState("");

  // one handler updates whichever field changed
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // the real backend arrives next week, so just show what we have
    setMessage("Booking request ready (backend coming next week).");
    console.log(form);
  };

  return (
    <div className="max-w-sm mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Book a Study Space</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <select
          className="border rounded p-2"
          name="spaceId"
          value={form.spaceId}
          onChange={handleChange}
          required
        >
          <option value="">Select a study space</option>
          <option value="1">Room A (4 seats)</option>
          <option value="2">Room B (6 seats)</option>
          <option value="3">Quiet Corner (1 seat)</option>
        </select>
        <input
          className="border rounded p-2"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          className="border rounded p-2"
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          required
        />
        <input
          className="border rounded p-2"
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          required
        />
        {message && <p className="text-green-600">{message}</p>}
        <button type="submit" className="bg-blue-600 text-white rounded p-2">
          Request Booking
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;