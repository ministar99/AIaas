import axios from 'axios'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './BoardList.css'
import { useGlobal } from './store';

export default function Home () {
    const serverPath = useGlobal()
    const [logged, setLogged]= useState(false);
    const [posts, setPosts] = useState([])

    const togo = useNavigate()
    
    const doLogout=async()=>{
        const res = await axios.get(`$(serverPath}/logout`,{withCredentials:true})
        console.log("doLogout")
        setLogged(false)
    }




    const checkUser = async() => {
        try{
            const res = await axios.get("http://127.0.0.1:8000/checkLogin",{withCredentials:true})
            if(res.data.result==="ok"){
                setLogged(true)
            }else{
                setLogged(false)
            }
        }catch(error){
            console.log(error)
        }

    }

    const fetchPost = async() =>{
        try{
            const res= await axios.get("http://127.0.0.1:8000/posts", {withCredentials:true})
            
            setPosts(res.data)
            console.log(setPosts)
        }catch(error){
            console.log(error)
        }
    }

    useEffect(()=>{
        checkUser()
        fetchPost()
    },[])

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('ko-KR'); 
    };

return(
        <div className="board-container">
            <h1>HOME</h1>
            
            <div className="button-group">
                {logged && <button onClick={() => togo("/board")} className="button-style">글쓰기</button>}
                
                <div>
                    {logged ? <button onClick={doLogout} className="button-style">로그아웃</button> :
                        <>
                            <NavLink to="/login" className="button-style" style={{ marginRight: '10px' }}>로그인</NavLink>
                            <NavLink to="/signup" className="button-style">회원가입</NavLink>
                        </>
                    }
                </div>
            </div>

            <table className="board-table">
                <thead>
                    <tr>
                        <th style={{ width: '60%' }}>제목</th>
                        <th style={{ width: '15%' }}>작성자</th>
                        <th style={{ width: '25%' }}>작성일</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.length > 0 ? (
                        posts.map(x=>(
                            <tr key={x.id} onClick={()=>togo(`/view/${x.id}`)}>
                                <td>{x.title}</td>
                                <td>{x.writer}</td>
                                <td>{formatDate(x.created)}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" style={{ textAlign: 'center', padding: '15px' }}>
                                게시글이 없습니다.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}