import { useState, useEffect } from "react";
import { useNavigate, NavLink,useParams } from "react-router-dom";
import { useGlobal } from "./store";
import axios from "axios";

export default function View () {
    
    const serverPath = useGlobal(x=>x.serverPath)
    const [postdata,setPostdata] = useState({})
    const {id} = useParams()

    const getPosting =async() =>{
        try{
            const res = await axios.get(`${serverPath}/getposting/${id}`)
            setPostdata(res.data)
        }catch(error){
            console.log(error)
        }
    }
    
    
    
    useEffect(()=>{
        getPosting()
    },[])
    
    
    return(
        <table>
            <tbody>
                <tr>
                    <td>Title</td>
                    <td>{postdata.title}</td>
                </tr>
                <tr>
                    <td>Content</td>
                    <td>{postdata.content}</td>
                </tr>
                <tr>
                    <td>Writer</td>
                    <td>{postdata.writer}</td>
                </tr>
                <tr>
                    <td>hit</td>
                    <td>{postdata.hit}</td>
                </tr>
                <tr>
                    <td>Created</td>
                    <td>{postdata.created}</td>
                </tr>
                <tr>
                    <td colSpan={2}>
                        <NavLink to='/'>목록으로</NavLink>
                    </td>
                </tr>
            </tbody>
        </table>
    )
}