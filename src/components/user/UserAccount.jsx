import React, { useContext } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { UserContextAPI } from "../../context/UserContext";
import Spinner from "../../helpers/Spinner";

const UserAccount = () => {
  let { authuser } = useContext(AuthContextAPI);
  let { userProfile, loading } = useContext(UserContextAPI);
  return (
    <section className="bg-blue-200 w-[100%] flex items-center justify-center">
      <article className="min-h-[300px] w-[40%] bg-blue-500 rounded-xl p-5">
        <header className="h-[100px] w-[100%] rounded-t-xl bg-blue-600 h-[30%] flex flex-col items-center ">
          <img
            src={authuser?.photoURL}
            alt=""
            className="w-28 h-25 rounded-full ml-2 -mt-20 rounded-full"
          />
          <h2>{authuser?.displayName}</h2>
          <h2>{authuser?.email}</h2>
        </header>
        {userProfile ? (
          <div>
            <h2 className="text-2xl text-center ">Personal Info</h2>
            <article className="flex flex-wrap gap-4 mt-2">
              <div className="bg-blue-400 w-[48%] py-2 px-4 rounded-lg">
                <h2 className="font-semibold">PHONE NO:</h2>
                <p>{userProfile?.phoneNumber}</p>
              </div>
              <div className="bg-blue-400 w-[48%] py-2 px-4 rounded-lg">
                <h2 className="font-semibold">DATE OF BIRTH:</h2>
                <p>{userProfile?.dateOfBirth}</p>
              </div>
              <div className="bg-blue-400 w-[48%] py-2 px-4  rounded-lg">
                <h2 className="font-semibold">GENDER:</h2>
                <p>{userProfile?.gender}</p>
              </div>
              <div className="bg-blue-400 w-[48%] py-2 px-4  rounded-lg">
                <h2 className="font-semibold">LANGUAGES:</h2>
                <p>{userProfile?.language}</p>
              </div>
              <div className="bg-blue-400 w-[100%] py-2 px-4  rounded-lg">
                <h2 className="font-semibold">ADDRESS:</h2>
                <p>{userProfile?.address}</p>
              </div>
            </article>
          </div>
        ) : (
          <>
            <div className=" flex-col  flex items-center justify-center h-[150px] w-[100%] gap-4 ">
              <h2 className="font-bold">User Data Not Found</h2>
              <NavLink
                to="/user-profile/update-profile"
                className="py-2 px-4 rounded-lg bg-blue-700 hover:bg-blue-900  border-2 "
              >
                Add User Data
              </NavLink>
            </div>
          </>
        )}
      </article>
      {loading && <Spinner />}
    </section>
  );
};

export default UserAccount;
