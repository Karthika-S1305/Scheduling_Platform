import { useState } from "react";

const times = ["10:00 AM", "11:00 AM", "2:00 PM"];

export default function TimeSlots() {
  const [selectedTime, setSelectedTime] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  const handleBooking = async () => {
    await fetch("http://localhost:5000/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        guestName: form.name,
        guestEmail: form.email,
        date: "2026-03-30",
        time: selectedTime
      })
    });

    alert("Booking Confirmed");
    setForm({
      name: "",
      email: ""
    })
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Select a Time</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {times.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTime(t)}
            className={`border rounded-lg p-4 shadow transition ${
              selectedTime === t
                ? "bg-blue-500 text-white"
                : "hover:bg-blue-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {selectedTime && (
        <div className="bg-white shadow p-4 rounded">
          <h3 className="mb-2">Book for {selectedTime}</h3>

          <input
            placeholder="Your Name"
            className="border p-2 w-full mb-2"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Your Email"
            className="border p-2 w-full mb-2"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <button
            onClick={handleBooking}
            className="bg-blue-600 text-white w-full p-2 rounded"
          >
            Confirm Booking
          </button>
        </div>
      )}
    </div>
  );
}