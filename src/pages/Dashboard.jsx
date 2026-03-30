import TimeSlots from "../components/Timeslots";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Your Availability</h2>
      <TimeSlots />
    </div>
  );
}