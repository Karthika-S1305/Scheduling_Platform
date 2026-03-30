export default function BookingCard({ time, onBook }) {
  return (
    <button
      onClick={() => onBook(time)}
      className="border p-3 rounded hover:bg-blue-100"
    >
      {time}
    </button>
  );
}