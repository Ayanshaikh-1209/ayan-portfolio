import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useMotion } from "../context/MotionContext";

export const NavBar = () => {
  const { enabled, toggle } = useMotion();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-[#0D111A] px-6 py-4 backdrop-blur">
      <div className="flex space-x-8 text-[#F5F7FA] font-medium">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/journey">Journey</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <button
        onClick={toggle}
        className="flex items-center gap-1 rounded bg-[#527BFF] px-3 py-1 text-sm text-[#F5F7FA] hover:bg-[#3e63d9]"
      >
        {enabled ? <EyeOff size={16} /> : <Eye size={16} />}
        Motion {enabled ? "ON" : "OFF"}
      </button>
    </nav>
  );
};

