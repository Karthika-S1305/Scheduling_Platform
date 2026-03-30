import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleNavigate = () =>{
    navigate('/login')
  }
  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Scheduler</h1>
      <button className="bg-white text-blue-600 px-4 py-1 rounded" onClick={handleNavigate}>
        Login
      </button>
    </div>
  );
}