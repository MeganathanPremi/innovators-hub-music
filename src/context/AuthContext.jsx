import { onAuthStateChanged } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { __AUTH } from "../backend/FirebaseConfig";



export const AuthContextAPI = createContext();

const AuthProvider = (props) => {
  let [authuser, Setauthuser] = useState(null);

  useEffect(()=>{
    onAuthStateChanged(__AUTH, (userInfo) => {
        console.log(userInfo);
        if(userInfo?.emailVerified === true){   //optional chaining {?} used with empty array and obj which is for a 3-4sec 
            Setauthuser(userInfo)
            window.localStorage.setItem("TOKEN",userInfo.accessToken)
        }
        else{
            Setauthuser(null)
            window.localStorage.removeItem("TOKEN")
        }
      });
  },[__AUTH])

  return (
    <AuthContextAPI.Provider value={{ authuser, Setauthuser }}>
      {props.children}
    </AuthContextAPI.Provider>
  );
};
export default AuthProvider;
