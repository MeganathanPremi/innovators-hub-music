import { doc, onSnapshot } from "firebase/firestore"
import { createContext, useContext, useEffect, useState } from "react"
import { AuthContextAPI } from "./AuthContext"
import { __DB } from "../backend/FirebaseConfig"

 export let UserContextAPI=createContext()

let UserProvider =(props)=>{
    let[userProfile,setUserProfile]=useState(null)
    let[loading,setLoading]=useState(true)
    let {authuser}=useContext(AuthContextAPI)
    useEffect(()=>{
        let fetchProfile =()=>{
            let user_collection=doc(__DB,"user-profile",authuser?.uid)
            onSnapshot(user_collection,(data)=>{
                //console.log(data.data())
                setUserProfile(data.data())

            })
        }
        if(authuser){
            fetchProfile()

        }
        setLoading(false)
      
    },[authuser])

    return <UserContextAPI.Provider value={{userProfile,loading}}>
        {props.children}
    </UserContextAPI.Provider>
    

}
export default UserProvider