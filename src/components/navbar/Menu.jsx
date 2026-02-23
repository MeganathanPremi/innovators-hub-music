import React, { useContext } from "react";
import { Navigate, NavLink, useNavigate } from "react-router-dom";
import { AuthContextAPI } from "../../context/AuthContext";
import { signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { __AUTH } from "../../backend/FirebaseConfig";
import { FaUserCircle } from "react-icons/fa";
import { UserContextAPI } from "../../context/UserContext";
import Spinner from "../../helpers/Spinner";

const Menu = () => {
  let { authuser } = useContext(AuthContextAPI);
  let { userProfile, loading } = useContext(UserContextAPI);
  let navigate = useNavigate();

  const logout = async () => {
    try {
      await signOut(__AUTH);
      toast.success("logged out");
      navigate("/auth/login");
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <aside>
      <ul className="flex gap-3 pt-4 items-center">
        {userProfile?.role === "admin" && (
          <li>
            <NavLink
              to="admin"
              className={(obj) => {
                let { isActive } = obj;
                return `py-2 px-4 rounded-lg font-semibold cursor-pointer hover:bg-blue-800 ${
                  isActive && "bg-blue-600 border-b-3"
                }`;
              }}
            >
              ADMIN
            </NavLink>
          </li>
        )}
        <li>
          <NavLink
            to="/"
            className={(obj) => {
              let { isActive } = obj;
              return `py-2 px-4 rounded-lg font-semibold cursor-pointer hover:bg-blue-800 ${
                isActive && "bg-blue-600 border-b-3"
              }`;
            }}
          >
            HOME
          </NavLink>
        </li>
        {authuser ? (
          <>
            <li>
              <button
                className="py-2 px-4 rounded-lg font-semibold cursor-pointer  hover:bg-blue-800 "
                onClick={logout}
              >
                LOGOUT
              </button>
            </li>
            <li>
              <NavLink to={"/user-profile"}>
                <img
                  src={authuser.photoURL}
                  alt=""
                  className="h-[30px] w-[30px] color:white rounded-full"
                />
              </NavLink>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink
                to="auth/login"
                className={(obj) => {
                  let { isActive } = obj;
                  return ` py-2 px-4 rounded-lg font-semibold cursor-pointer hover:bg-blue-800 ${
                    isActive && "bg-blue-600 border-b-3"
                  }`;
                }}
              >
                LOGIN
              </NavLink>
            </li>
            <li>
              <NavLink
                to="auth/register"
                className={(obj) => {
                  let { isActive } = obj;
                  return `py-2 px-4 rounded-lg font-semibold cursor-pointer hover:bg-blue-800 ${
                    isActive && "bg-blue-600 border-b-3"
                  }`;
                }}
              >
                REGISTER
              </NavLink>
            </li>
          </>
        )}
      </ul>
      {loading && <Spinner />}
    </aside>
  );
};

export default Menu;
