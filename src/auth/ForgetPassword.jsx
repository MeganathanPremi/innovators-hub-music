import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { SiMinutemailer } from "react-icons/si";
import toast from 'react-hot-toast';
import { sendPasswordResetEmail } from 'firebase/auth';
import { __AUTH } from '../backend/FirebaseConfig';
import Spinner from '../helpers/Spinner';

const ForgetPassword = () => {
    let[email,setEmail]=useState("")
    let[isloading,setIsloading]=useState(false)
    let navigate=useNavigate()

    const handlechange=(e)=>{
        setEmail(e.target.value)

    }
    const handlesubmit =async (e)=>{
        e.preventDefault()
        try{
            await sendPasswordResetEmail(__AUTH,email)
            toast.success("reset link sent to mail")
            navigate("/auth/login")


        }catch(error){
            toast.error(error.message)
        }
    }
  return (
    <div>
         <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
              <div className=" w-[30%] bg-slate-700 rounded-lg ">
                <header>
                  <h1 className="text-center text-3xl p-5">Forget Password</h1>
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
        
                        
        
                        <div>
                          <button
                            type="submit"
                            className="outline-none w-[80%] ml-10 border-2 mt-2 pt-3 pb-3 pl-5 pr-5 rounded-md bg-blue-700  hover:bg-blue-800 shadow-xl shadow-slate-600/70 ..."
                          >
                            Reset Password
                          </button>
                        </div>
                        
                        <div className="mt-1 text-center w-[80%]  bg-red-600 block font-semibold text-white rounded-md py-2 ml-10 outline-none border-2 hover:bg-red-700">
                          <NavLink to="/auth/forget-password" className="text-white">
                             cancel
                          </NavLink>
                        </div>
                      </div>
                    </form>
                  </main>
                </header>
              </div>
              {isloading && <Spinner />}
            </section>
      
    </div>
  )
}

export default ForgetPassword
