import BookingCard from "./Booking";

const times = ["10:00 AM", "11:00 AM", "2:00 PM"];

export default function TimeSlots() {
  const handleBooking = async (time) => {
    await fetch("http://localhost:5000/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "123",
        guestName: "Test",
        guestEmail: "test@mail.com",
        date: "2026-03-30",
        time
      })
    });
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      {times.map((t) => (
        <BookingCard key={t} time={t} onBook={handleBooking} />
      ))}
    </div>
  );
}