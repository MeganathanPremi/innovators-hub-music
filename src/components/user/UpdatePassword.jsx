import React, { useContext, useState } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { reauthenticateWithCredential, updatePassword } from "firebase/auth";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import {
  EmailAuthCredential,
  EmailAuthProvider,
} from "firebase/auth/web-extension";
import { useNavigate } from "react-router-dom";

const UpdatePassword = () => {
  let { authuser } = useContext(AuthContextAPI);
  let [togglepassword, setTogglepassword] = useState(false);
  let [togglenewpassword, setTogglenewpassword] = useState(false);
  let [toggleconfirmpassword, setToggleconfirmpassword] = useState(false);
  let [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  let { newPassword, confirmPassword,currentPassword } = password;
  let [loading, setLoading] = useState(false);
  let navigate=useNavigate()

  let handleChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setPassword({ ...password, [key]: value });
  };

  let reauthenticateUser = async (e) => {
    try {
      const credential = EmailAuthProvider.credential(
        authuser.email,
        password.currentPassword
      );
      reauthenticateWithCredential(authuser, credential);
      return;
    } catch (error) {
      toast.error("Reauthentication failed !! Please check your password..");
      return;
    }
  };

  let handlesubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Password does not match with confirm password");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("password must be greater than 6 character");
      return;
    }
    try {
      await updatePassword(authuser, newPassword);
      toast.success("Password changed Successfully!!");
      navigate("/user-profile")
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="bg-blue-200 w-[100%] flex items-center justify-center">
      <article className="min-h-[300px] w-[40%] bg-slate-900 rounded-xl p-5">
        <h1 className="text-center text-2xl"></h1>
        <form
          action=""
          className="flex flex-col gap-5 mt-5"
          onSubmit={handlesubmit}
        >
          <div className="relative">
            <label htmlFor="currentpassword" className="block text-md">
              Current Password :
            </label>
            <input
              type={togglepassword ? "text" : "password"}
              id="currentpassword"
              placeholder="enter your current password"
              className="outline-none border-1 w-full mt-1 rounded-md pl-3 py-1 "
              onChange={handleChange}
              name="currentPassword"
              value={currentPassword}
            />
            {togglepassword ? (
              <FaEye
                className="absolute top-9 right-3 cursor-pointer"
                onClick={() => setTogglepassword(!togglepassword)}
              />
            ) : (
              <FaEyeSlash
                className="absolute top-9 right-3 cursor-pointer"
                onClick={() => setTogglepassword(!togglepassword)}
              />
            )}
          </div>

          <div className="relative">
            <label htmlFor="password" className="block text-md">
              New Password :
            </label>
            <input
              type={togglenewpassword ? "text" : "password"}
              id="password"
              placeholder="enter your  new password"
              className="outline-none border-1 w-full mt-1 rounded-md pl-3 py-1 "
              onChange={handleChange}
              name="newPassword"
              value={newPassword}
            />
            {togglenewpassword ? (
              <FaEye
                className="absolute top-9 right-3 cursor-pointer"
                onClick={() => setTogglenewpassword(!togglenewpassword)}
              />
            ) : (
              <FaEyeSlash
                className="absolute top-9 right-3 cursor-pointer"
                onClick={() => setTogglenewpassword(!togglenewpassword)}
              />
            )}
          </div>

          <div className="relative">
            <label htmlFor="password" className="block text-md">
              Confirm Password :
            </label>
            <input
              type={toggleconfirmpassword ? "text" : "password"}
              id="password"
              placeholder="confirm your password"
              className="outline-none border-1 w-full mt-1 rounded-md pl-3 py-1 "
              onChange={handleChange}
              name="confirmPassword"
              value={confirmPassword}
            />
            {toggleconfirmpassword ? (
              <FaEye
                className="absolute top-9 right-3 cursor-pointer"
                onClick={() => setToggleconfirmpassword(!toggleconfirmpassword)}
              />
            ) : (
              <FaEyeSlash
                className="absolute top-9 right-3 cursor-pointer"
                onClick={() => setToggleconfirmpassword(!toggleconfirmpassword)}
              />
            )}
          </div>

          <div>
            <button
              type="submit"
              className="py-2 px-4 rounded-lg bg-blue-700 hover:bg-blue-900  border-2 w-[100%]"
              disabled={loading}
            >
              {loading ? "Updating..." : "SUBMIT"}
            </button>
          </div>
        </form>
      </article>
    </section>
  );
};

export default UpdatePassword;


