import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { SiMinutemailer } from "react-icons/si";
import { FaEyeSlash } from "react-icons/fa";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { __AUTH } from "../backend/FirebaseConfig";
import Spinner from "../helpers/Spinner";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

const Register = () => {
  let [togglepassword, setTogglepassword] = useState(false);
  let [toggleconfirmpassword, setToggleconfirmpassword] = useState(false);
  let[isloading,setIsloading]=useState(false)
  let navigate=useNavigate()

  let [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const { username, email, password, confirmpassword } = data;

  let handlechange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setData({ ...data, [key]: value });
  };

  let handlesubmit = async (e)=>{
    e.preventDefault()
    try{
      setIsloading(true)
      if(password !== confirmpassword){
        toast.error("Confirm Password Not Match")
        setData({...data,confirmpassword:" "})
      }
      else{
        let obj=await createUserWithEmailAndPassword (__AUTH,email,password)
        let {user}=obj;

        await updateProfile(user,{
          displayName:username,
          photoURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnFRPx77U9mERU_T1zyHcz9BOxbDQrL4Dvtg&s"

        })
        sendEmailVerification(user)
        toast("Verification link sent")
        toast.success("user register")
        navigate("/auth/login")
      }
    }
    catch(error){
      console.log(error.message);
      toast.error(error.message) 
    }
    finally{
      setIsloading(false)
    }

  }
  return (
    <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
      <div className=" w-[30%] bg-slate-700 rounded-lg ">
        <header>
          <h1 className="text-center text-3xl p-5">Register</h1>
          <main className="p-2">
            <form action="" onSubmit={handlesubmit}>
              <div className="p-3 flex flex-col gap-3">
                <div>
                  <label htmlFor="username" className="block text-md">
                    UserName:
                  </label>
                  <input
                    type="text"
                    id="username"
                    placeholder="enter username "
                    className="outline-none border-1 w-full mt-1 rounded-md pl-3 py-1 "
                    onChange={handlechange}
                    name="username"
                    value={username}
                  />
                </div>

                <div className="relative">
                  <label htmlFor="email" className="block text-md">
                    Email:
                  </label>
                  <input
                    type="mail"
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

                <div className="relative">
                  <label htmlFor=" cfpassword" className="block text-md">
                    Confirm Password :
                  </label>
                  <input
                    type={toggleconfirmpassword ? "text" : "password"}
                    id="cfpassword"
                    placeholder="enter your password"
                    className="outline-none border-1 w-full mt-1 rounded-md pl-3 py-1 "
                    onChange={handlechange}
                    name="confirmpassword"
                    value={confirmpassword}
                  />
                  {toggleconfirmpassword ? (
                    <FaEye
                      className="absolute top-9 right-3 cursor-pointer"
                      onClick={() =>
                        setToggleconfirmpassword(!toggleconfirmpassword)
                      }
                    />
                  ) : (
                    <FaEyeSlash
                      className="absolute top-9 right-3 cursor-pointer"
                      onClick={() =>
                        setToggleconfirmpassword(!toggleconfirmpassword)
                      }
                    />
                  )}
                </div>

                <div>
                  <button className="outline-none w-[80%] ml-10 border-2 mt-2 pt-3 pb-3 pl-5 pr-5 rounded-md  hover:bg-blue-800 shadow-xl shadow-slate-600/70 ...">
                    SUBMIT
                  </button>
                </div>
                <div className="mt-2 text-center">
                  <span>Already have an account?
                    <NavLink to="/auth/login" className="text-red-500">Login</NavLink>
                  </span>
                </div>
              </div>
            </form>
          </main>
        </header>
      </div>
      {isloading && <Spinner/>}
    </section>
  );
};

export default Register;
