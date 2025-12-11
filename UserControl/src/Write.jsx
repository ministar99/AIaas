import { useState, useEffect } from "react";
import { useNavigate,useParams } from "react-router-dom";
import axios from "axios";

export default function Write(){
    const initValue ={id:'',name:'', gender:'', mobile:''}
    const [user, setUser]=useState(initValue)
    const {id} = useParams();
    const navi = useNavigate();
    
    const doChange=(e)=>{
        const {name, value} =e.target;
        setUser(x=>({...x, [name]:value}))
    }

    const doInsert=async()=>{
        if(user.name===''){
            alert('최소한 이름은 입력해야합니다'); return
        }
        
        try{
          let res = null 
          if(user.id==null || user.id==''){
            res = await axios.post(`http://127.0.0.1:8000/user/${user.name}/${user.gender}/${user.mobile}`)
            console.log(res.data)
            if(res.data.message==="ok"){
                setUser(initValue)
            }
          }else{
            res = await axios.put(`http://127.0.0.1:8000/user/${user.id}/${user.name}/${user.gender}/${user.mobile}`)
            console.log(res.data)
            if(res.data.message==="ok"){
                navi("/user")

            }
          }
          if(res.data.message==="ok"){
            setUser(initValue)
          } else{
            alert('Insertion Fail')
          } 
        }catch(error){
            console.log(error)

        }

    }
    const doFind =async(id)=>{
        try{
            const res = await axios.get(`http://127.0.0.1:8000/user/${id}`)
            console.log(res.data)
            setUser(res.data)
        }catch(error){
            console.log(error)

        }

    }
    useEffect(()=>{
        if(id!==''&&id!==null && id!==undefined){
            doFind(id)
        }

    },[])
    

    return(
        <>
            <input type="hidden" name="id" value={user.id}/>
            <table>
                <tbody>
                <tr>
                    <td>Name</td><td><input type="text" name="name" value={user.name} onChange={doChange}/></td>
                </tr>
                <tr>
                    <td>Gender</td><td><input type="radio" name="gender" value='male' checked={user.gender==='male'} onChange={doChange}/>Male
                                       <input type="radio" name="gender" value='female' checked={user.gender==='female'} onChange={doChange}/>Female</td>
                </tr>
                <tr>
                    <td>Mobile</td><td><input type="text" name="mobile" value={user.mobile} onChange={doChange}/></td>
                </tr>
                <tr>
                    <td colSpan={2} style={{textAlign:"center"}}>
                    <button onClick={doInsert}>등록</button>
                    <button onClick={()=>navi("/user")}>취소</button></td>
                </tr>
                </tbody>
            </table>
        </>
    )
}