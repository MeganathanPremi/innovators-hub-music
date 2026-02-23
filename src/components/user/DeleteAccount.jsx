import { deleteDoc } from "firebase/firestore";
import { doc } from "firebase/firestore";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { deleteUser } from "firebase/auth";
import { __DB } from "../../backend/FirebaseConfig";
import { AuthContextAPI } from "../../context/AuthContext";

const DeleteAccount = () => {
  let [text, setText] = useState("");
  let { authUser } = useContext(AuthContextAPI);
  let navigate = useNavigate();

  let handleChange = (e) => {
    setText(e.target.value);
  };
  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (text.toLowerCase().trim() === "delete account") {
        let user_collection = doc(__DB, "user-profile", authUser?.uid);
        await deleteUser(authUser);
        await deleteDoc(user_collection);
        toast.success("account deleted");
        navigate("/auth/register");
      } else {
        toast.error("Invalid message");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <section className="h-[100%] w-[100%] flex items-center justify-center bg-blue-200">
      <article className="min-h-[300px] w-[40%] bg-slate-900 rounded-xl p-4">
        <h2 className="text-center text-2xl text-red-500 pl-5 font-bold">Deleted Account</h2>
        <form className="mt-5 flex flex-col gap-2" onSubmit={handleSubmit}>
          <div>
            <h3 className="text-center">Are you sure you want to delete the account?</h3>
            <h3 className="text-center">If yes,Enter delete account</h3>
          </div>
          <input
            type="text"
            placeholder="Delete Account"
            className="outline-none border-1 w-[100%]  rounded-md pl-45 py-2 px-4  text-black bg-white mt-5"
            onChange={handleChange}
          />
          <button className="py-2 w-full rounded-lg bg-red-600 cursor-pointer hover:bg-red-800 mt-5">
            <span className="">Delete Account </span>
          </button>
        </form>
      </article>
    </section>
  );
};

export default DeleteAccount;

