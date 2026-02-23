import { updateProfile } from "firebase/auth";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Spinner from "../../helpers/Spinner";
import { AuthContextAPI } from "../../context/AuthContext";

const UpdatePicture = () => {
  let [picture, setPicture] = useState(null);
  let [preview, setPreview] = useState(null);
  let{authuser}=useContext(AuthContextAPI)
  let navigate= useNavigate()
  let[isloading,setIsloading]=useState(false)

  const handlechange = (e) => {
    //console.dir(e.target.files[0])
    let files = e.target.files[0];
    setPicture(files);

    if (files) {
      let url = URL.createObjectURL(files);
      console.log(url);
      setPreview(url);
      
    } 
    else
    {
    }
    
  };
  const handlesubmit = async (e) => {
    e.preventDefault();
    try{
      setIsloading(true)
      if(!picture){
        toast.error("Select a Photo")
        return ;
      }
      else{
        // cannot send obj so we are creating formdata -cloudinary
        const data=new FormData()
        data.append("file",picture)
        data.append("upload_preset","Innovators Hub Music")
        // we are posting
        let response=await fetch ("https://api.cloudinary.com/v1_1/dfcwyrt5l/image/upload" ,{
          method:"POST",
          body:data

        })
        let result=await response.json()
        console.log(result)

        await updateProfile(authuser,{
          photoURL:result.url
        })
        toast.success("Photo updated")
        navigate("/user-profile")

      }

    }catch(error){
      toast.error(error.message)
    }
    finally{
      setIsloading(false)
    }

  };
  return (
    <section className="bg-blue-200 w-[100%] flex items-center justify-center text-900">
      <article className="min-h-[300px] w-[40%] bg-blue-500 rounded-xl p-5 ">
        <h2 className="text-center text-2xl">UPLOAD PROFILE PICTURE</h2>
        <form
          action=""
          className="flex flex-col gap-5 mt-5"
          onSubmit={handlesubmit}
        >
          <div className="h-32 w-32 m-auto bg-gray-500 rounded-full">
            {preview ? (
              <img
                src={preview}
                alt=""
                className="h-[100%] w-[100%] rounded-full"
              />
            ) : (
              <div className="h-[100%] w-[100%] flex items-center justify-center bg-blue-400 rounded-full">
                No file Selected
              </div>
            )}
          </div>
          <label
            htmlFor="picture"
            className="block py-2 w-[100%] border-2 text-xl  border-dotted text-center rounded-lg bg-blue-600 cursor-pointer"
          >
            Select a Photo
          </label>
          <input
            type="file"
            id="picture"
            className="hidden"
            accept="image/*"
            onChange={handlechange}
            name="picure"
          />

          <button
            type="submit"
            className="py-2 px-4 rounded-lg bg-blue-700 hover:bg-blue-900 ml-25  border-2 w-[60%]"
          >
            Upload Photo
          </button>
        </form>
        {isloading && <Spinner/>}
      </article>
      
    </section>
  );
};

export default UpdatePicture;
