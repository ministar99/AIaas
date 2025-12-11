import { useEffect, useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import './mystyle.css'

export default function Userlist() {
    const [users,setUsers] = useState([])
    const navigate=useNavigate()
   
    const doUpdate=(e)=>{
        
        navigate(`/write/${e.target.id}`)

    }

    const doDelete=async(e)=>{
        if(!confirm('정말로 삭제하시겠습니까?')) return  //confirm을 false로 누르도록 하도록 하는 것(공식으로 침)
        
        try{
        const res = await axios.delete(`http://127.0.0.1:8000/user/${e.target.id}`)
        }catch(error){
            console.log(error)
        }
        doGet()
    }
    const doGet = async() =>{
        try {
            const res = await axios.get('http://127.0.0.1:8000/user')
            console.log(res)
            setUsers(res.data)
            }catch(error){

            }
        }

    const myStyle = {border:"1px solid bvlack"}
    useEffect(()=>{
        
        doGet()
    },[])
    return(
    <>
        <table style={{borderCollapse:"collapse"}}>
        <thead>
            <tr><th style={myStyle}>ID</th><th style={myStyle}>NAME</th>
            <th style={myStyle}>Gender</th><th style={myStyle}>Mobile</th><th></th><th></th></tr>
        </thead>
        <tbody>
            {users.map((user)=>(
                <tr><td style={myStyle}>{user.id}</td><td style={myStyle}>{user.name}</td>
                <td style={myStyle}>{user.gender}</td><td style={myStyle}>{user.mobile}</td>
                <td style={myStyle}><button onClick={doUpdate} id={user.id}>수정</button> 
                                    <button onClick={doDelete} id={user.id}>삭제</button>
                </td></tr>
            ))}
        </tbody>
        </table><br />
        <button onClick={()=>navigate("/write")}>회원추가</button>
    </>    
    )

}