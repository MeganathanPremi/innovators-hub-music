import React from "react";
import { NavLink } from "react-router-dom";
import { IoIosAlbums } from "react-icons/io";
import { MdSpaceDashboard } from "react-icons/md";

const AdminSidebar = () => {
  return (
    <div className="bg-blue-900 w-[16%] px-4 py-8 leading-5 shrink-0 h-[calc(100vh-70px)] sticky top-[70px] ">
      <ul className="flex flex-col gap-4">
        <li>
          <NavLink
            to="/admin"
            end
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg font-semibold cursor-pointer flex items-center gap-2 hover:bg-blue-900  ${
                isActive && "bg-blue-400 border-b-3"
              }`;
            }}
          >
            {" "}
            <MdSpaceDashboard />
            DASHBOARD
          </NavLink>
        </li>
        <li>
          <NavLink
            to="add-album"
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg font-semibold cursor-pointer flex items-center gap-2 hover:bg-blue-900  ${
                isActive && "bg-blue-400 border-b-3"
              }`;
            }}
          >
            {" "}
            <IoIosAlbums />
            ADD ALBUMS
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default AdminSidebar;
