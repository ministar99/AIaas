import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { useGlobal } from "./store"

export default function Login() {

    const [user, setUser] = useState({loginid:'', password:''})
    const goto = useNavigate()

    const doChange = (e) =>{
        const {name, value} = e.target;
        setUser(prev=>({...prev,[name]:value}))
    }
    const doLogin=async()=>{
        try{
            const res=await axios.post('http://127.0.0.1:8000/login',user,{withCredentials:true})
            console.log(res.data)
            if(res.data.result==='ok'){
                goto("/")
            }else{
                goto("/login")
            }
        }catch(error){
            console.log(error)
        }
    }
    const doCancel=()=>{
        
    }

    return(
        <table>
            <tbody>
                <tr><td>Login ID</td>
                <td><input type="text" name="loginid" onChange={doChange} value={user.loginid}/></td></tr>
                <tr><td>Password</td>
                <td><input type="password" name="password" onChange={doChange} value={user.password}/></td></tr>
                <tr><td colSpan={2} style={{textAlign:"center"}}/>
                <td><button onClick={doLogin}>Log IN</button>
                <button onClick={doCancel}>Cancel</button></td>
                </tr>
            </tbody>
        </table>
    )

}