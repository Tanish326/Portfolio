import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  return (
    <div className="bg-black h-auto sticky top-0 p-4 z-50">

      <div className="flex justify-between items-center">

        <h1 className="text-emerald-500 text-3xl font-bold">
          Tanish.dev
        </h1>


        <div className="flex gap-4">

          <button
            onClick={() => navigate("/")}
            className="text-emerald-500"
          >
            Home
          </button>


          <button
            onClick={() => navigate("/projects")}
            className="text-emerald-500"
          >
            Projects
          </button>


          <button
            onClick={() => navigate("/contact")}
            className="text-emerald-500"
          >
            Contact
          </button>


        </div>

      </div>

    </div>
  );
};

export default Navbar;