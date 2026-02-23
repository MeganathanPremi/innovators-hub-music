import {
  sendEmailVerification,
  signInWithEmailAndPassword,
} from "firebase/auth";
import React, { useContext, useState } from "react";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { __AUTH } from "../backend/FirebaseConfig";
import { FaEyeSlash } from "react-icons/fa";
import { SiMinutemailer } from "react-icons/si";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import Spinner from "../helpers/Spinner";
import { AuthContextAPI } from "../context/AuthContext";

const Login = () => {
  let [togglepassword, setTogglepassword] = useState(false);
  let [isloading, setIsloading] = useState(false);
  let [data, setData] = useState({
    email: " ",
    password: "",
  });
  let { email, password } = data;
  let navigate = useNavigate();
  let{Setauthuser}=useContext(AuthContextAPI)


  let handlechange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setData({ ...data, [key]: value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setIsloading(true);
      let obj = await signInWithEmailAndPassword(__AUTH, email, password);
      let { user } = obj;
      console.log(user);

      if (user.emailVerified === true) {
        toast.success("Login Successful");
        Setauthuser(user)
        navigate("/");
      } else {
        toast.error("Verify your email");
        sendEmailVerification(user);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error)
    } finally {
      setIsloading(false);
    }
  };
  return (
    <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
      <div className=" w-[30%] bg-slate-700 rounded-lg ">
        <header>
          <h1 className="text-center text-3xl p-5">Login</h1>
          <main className="p-2">
            <form action="" onSubmit={handlesubmit}>
              <div className="p-3 flex flex-col gap-3">
                <div className="relative">
                  <label htmlFor="email" className="block text-md">
                    Email:
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="enter username "
                    className="outline-none border-1 w-full mt-1 rounded-md pl-3 py-1 "
                    onChange={handlechange}
                    name="email"
                    value={email}
                  />

                  <SiMinutemailer className="absolute top-9 right-3" />
                </div>

                <div className="relative">
                  <label htmlFor="password" className="block text-md">
                    Password :
                  </label>
                  <input
                    type={togglepassword ? "text" : "password"}
                    id="password"
                    placeholder="enter your password"
                    className="outline-none border-1 w-full mt-1 rounded-md pl-3 py-1 "
                    onChange={handlechange}
                    name="password"
                    value={password}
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

                <div>
                  <button
                    type="submit"
                    className="outline-none w-[80%] ml-10 border-2 mt-2 pt-3 pb-3 pl-5 pr-5 rounded-md  hover:bg-blue-800 shadow-xl shadow-slate-600/70 ..."
                  >
                    SUBMIT
                  </button>
                </div>
                <div className="mt-2 text-center">
                  <span>
                    Do Not have an account?
                    <NavLink to="/auth/register" className="text-red-500">
                      Register
                    </NavLink>
                  </span>
                </div>
                <div className="mt-1 text-center">
                  <NavLink to="/auth/forget-password" className="text-white">
                    Forget Password 
                  </NavLink>
                </div>
              </div>
            </form>
          </main>
        </header>
      </div>
      {isloading && <Spinner />}
    </section>
  );
};

export default Login;
