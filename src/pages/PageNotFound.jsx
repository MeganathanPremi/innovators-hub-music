import React from "react";
import { NavLink } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-l from-slate-700 to-slate-800 text-center p-6 shadow-md rounded-lg ">
      <img
        src="https://img.freepik.com/free-vector/error-colored-isometric-composition-signs-tools-materials-solving-problems-errors-computer-vector-illustration_1284-67437.jpg?t=st=1743096186~exp=1743099786~hmac=2292d06256b1aa1cf71119e2270bd00dc84df013ec75e2807565c872a11171db&w=826"
        alt="Page not found illustration"
        className="max-w-md w-3/4 md:w-1/2 mx-auto rounded-full shadow-lg  ring-4 ring-yellow-500 shadow-neon animate-pulse"
      />

      <h1 className="text-3xl font-bold text-gray-800 mt-6 text-white">
        404 - Page Not Found
      </h1>
      <p className="text-yellow-500 mt-2">
        Oops! The page you're looking for doesn't exist.
      </p>
      <div className="flex gap-12 mt-5">
        <img
          src="https://img.icons8.com/?size=100&id=STztBzcrZxVm&format=png&color=000000"
          alt=""
          className="mt-3"
        />
        <NavLink
          to="/"
          className="mt-15 px-6 py-3 relative bottom-6  font-bold bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-800 ring-4 ring-yellow-500 transition"
        >
          GO BACK TO HOME
        </NavLink>
        <button className="mt-15 px-6 py-3 relative bottom-6  font-bold bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-800 ring-4 ring-yellow-500 transition">CONTACT US</button>
        <img
          src="https://img.icons8.com/?size=100&id=OetYoGJk1CCi&format=png&color=000000"
          alt="Left Arrow GIF"
          className="mt-3"
        />
      </div>
    </div>
  );
};

export default PageNotFound;
