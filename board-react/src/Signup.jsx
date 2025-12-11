import {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Signup(){

    const initValue = {loginid:'',password:''}
    const [user, setUser] = useState(initValue)
    const goto = useNavigate()

    const doChange=(e)=>{
        const {name, value} = e.target
        setUser(prev=>({...prev, [name]:value}))
    }

    const doSignup=async()=>{
        try{
            const res = await axios.post('http://127.0.0.1:8000/signup',user,{withCredentials:true})
            console.log(res.data)
            if(res.data.result==="ok"){
                alert('회원가입 성공')
                goto("/login")
            }else{
                alert('회원가입 실패')
                setUser(initValue)
            }
        }catch(error){
            console.log(error)
        }    

    }

    return(
        <>
        <table style={{margin:'0 auto'}}>
            <tbody>
                <tr>
                    <td>로그인 아디이</td><td><input name="loginid" onChange={doChange} value={user.loginid} 
                                            placeholder='사용할 아이디' autoComplete='new-username'/></td>
                </tr>
                <tr>    
                    <td>비밀번호</td><td><input type='password' name="password" onChange={doChange} value={user.password}
                                        placeholder='사용할 비밀번호' autoComplete='new-password'/></td>
                </tr>
                <tr>
                    <td colSpan={2}>
                        <button onClick={doSignup}>등록</button>
                        <button onClick={()=>goto('/')}>취소</button>
                    </td>
                </tr>
            </tbody>
        </table>
        </>
    )
}