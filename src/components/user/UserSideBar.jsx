import React from "react";
import { NavLink } from "react-router-dom";
import { FaHouseUser } from "react-icons/fa6";
import { SlPicture } from "react-icons/sl";
import { MdTipsAndUpdates } from "react-icons/md";
import { TbPasswordUser } from "react-icons/tb";

const UserSideBar = () => {
  return (
    <div className="bg-blue-800 w-[16%] px-4 py-8 leading-5 shrink-0">
      <ul className="flex-col flex gap-8">
        <li>
          <NavLink
            to="/user-profile"
            end
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg font-semibold cursor-pointer flex items-center gap-2 hover:bg-blue-900  ${
                isActive && "bg-blue-400 border-b-3"
              }`;
            }}
          >
            <span>
              <FaHouseUser />
            </span>
            <span>My-Account</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg font-semibold cursor-pointer flex items-center gap-2 hover:bg-blue-900 ${
                isActive && "bg-blue-400 border-b-3"
              }`;
            }}
            to="/user-profile/user-picture"
          >
            <span>
              <SlPicture />
            </span>
            <span>Update Picture</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg ffont-semibold cursor-pointer flex items-center gap-2 hover:bg-blue-900 ${
                isActive && "bg-blue-400 border-b-3"
              }`;
            }}
            to="update-profile"
          >
            <span>
              <MdTipsAndUpdates />
            </span>
            <span>Update Profile</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg ffont-semibold cursor-pointer flex items-center gap-2 hover:bg-blue-800 ${
                isActive && "bg-blue-600 border-b-3"
              }`;
            }}
            to="update-password"
          >
            <span>
              <TbPasswordUser />
            </span>
            <span>Update Password</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg ffont-semibold cursor-pointer flex items-center gap-2 hover:bg-red-900 ${
                isActive && "bg-red-600 border-b-3"
              }`;
            }}
            to="delete-account"
          >
            <span>
              <TbPasswordUser />
            </span>
            <span>Delete Account</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default UserSideBar;
