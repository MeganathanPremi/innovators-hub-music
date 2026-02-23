import React, { useContext, useState } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import { __DB } from "../../backend/FirebaseConfig";
import { doc, setDoc, setIndexConfiguration } from "firebase/firestore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Spinner from "../../helpers/Spinner";
import { UserContextAPI } from "../../context/UserContext";

const UpdateProfile = () => {
  let { authuser } = useContext(AuthContextAPI);
  let {userProfile}=useContext(UserContextAPI)
  let[loading,setLoading]=useState(false)
  let navigate=useNavigate()
  //let{loading}=useContext(UserContextAPI)
  let [data, setData] = useState({
    phoneNo: userProfile?.phoneNumber,
    dob: userProfile?.dateOfBirth,
    language: userProfile?.language,
    gender: userProfile?.gender,
    address: userProfile?.address,
  });
  let { phoneNo, dob, language, gender, address } = data;

  let handlechange = (e) => {
    let key = e.target.name;
    let value = e.target.value;
    setData({ ...data, [key]: value });
  };

  let handlesubmit = async (e) => {
    e.preventDefault();
    let { displayName, email, photoURL, uid } = authuser;
    let payload = {
      name: displayName,
      email: email,
      photo: photoURL,
      id: uid,
      phoneNumber: phoneNo,
      dateOfBirth: dob,
      gender: gender,
      language: language,
      address: address,
      role:"user"
    };
   
    try{
      console.log(payload)
     setLoading(true)
      let user_collection=doc(__DB,"user-profile",uid)
      await setDoc(user_collection,payload)
      toast.success("Data Updated and Submitted Successfully")
      navigate("/user-profile")
      

    }catch(error){
      toast.error(error.message)

    }finally{
      setLoading(false)
    }
  };
  return (
    <section className="bg-blue-200 w-[100%] flex items-center justify-center text-blue-900">
      <article className="min-h-[300px] w-[55%] bg-giggle-500 rounded-xl p-5 bg-blue-500">
        <h2 className="text-center text-2xl">UPLOAD PROFILE DATA</h2>
        <form
          action=""
          className="mt-8 flex flex-col gap-4"
          onSubmit={handlesubmit}
        >
          <article className="flex gap-5  ">
            <div className="flex flex-col gap-2 w-[48%]  bg-blue-400 rounded-md ">
              <label htmlFor="phone" className="block text-20px bg-blue-400 rounded-lg">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                placeholder="enter phone number"
                className="outline-none bg-white rounded-lg py-2 px-4 w-[100%] text-black"
                onChange={handlechange}
                name="phoneNo"
                value={phoneNo}
              />
            </div>

            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="dob" className="block text-20px">
                Date Of Birth
              </label>
              <input
                type="date"
                id="dob"
                placeholder="enter your Date Of Birth"
                className="outline-none bg-white rounded-lg py-2 px-4 w-[100%] text-black"
                onChange={handlechange}
                name="dob"
                value={dob}
              />
            </div>
          </article>

          <article className="flex gap-5">
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="language" className="block text-20px">
                Language
              </label>
              <input
                type="text"
                id="language"
                placeholder="enter your languages"
                className="outline-none bg-white rounded-lg py-2 px-4 w-[100%] text-black"
                onChange={handlechange}
                name="language"
                value={language}
              />
            </div>

            <div className="flex flex-col gap-2 w-[48%] mt-4">
              <label className="block text-20px">Gender</label>
              <div className="flex gap-5">
                <input
                  type="radio"
                  onChange={handlechange}
                  name="gender"
                  value="male"
                  checked={gender=="male"}
                />
                <span className="">Male</span>

                <input
                  type="radio"
                  onChange={handlechange}
                  name="gender"
                  value="female"
                  checked={gender=="female"}
                />
                <span>Female</span>

                <input
                  type="radio"
                  onChange={handlechange}
                  name="gender"
                  value="other"
                  checked={gender=="other"}
                />
                <span>Other</span>
              </div>
            </div>
          </article>

          <article className="flex gap-5 ">
            <div className="flex flex-col gap-2 w-[100%] ">
              <label htmlFor="address" className="block text-20px ml-2">
                Address
              </label>
              <textarea
                id="address"
                placeholder="enter your address"
                className="outline-none bg-white rounded-lg w-[100%] text-black"
                name="address"
                value={address}
                onChange={handlechange}
              ></textarea>
            </div>
          </article>

          <article>
            <button
              type="submit"
              className="py-2 px-4 rounded-lg bg-blue-700 hover:bg-blue-900  border-2 w-[100%] text-white font-bold"
            >
              SUBMIT
            </button>
          </article>
        </form>
      </article>
      {loading && <Spinner/>}   
       </section>
  );
};

export default UpdateProfile;
