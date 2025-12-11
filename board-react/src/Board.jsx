import axios from "axios"
import {useState} from 'react'
import { useNavigate } from "react-router-dom"
import './BoardWrite.css'
import { useGlobal } from "./store"

export default function Board (){

    const userid = useGlobal(x=>x.userid)
    const togo = useNavigate()
    const [postdata, setPostdata] = useState({title:'', content:'',writer:userid})
    

    const doWrite = (e) => {
        const {name, value} = e.target
        setPostdata(prev=>({...prev,[name]:value}))
    }
    
    const doSubmit=async()=>{
        try{
            const res= await axios.post(`${severPath}/posts`,postdata,{withCredentials:true})
            console.log(res.data)
            if(res.data.result==="ok"){
                alert('등록이 완료 되었습니다.')
                togo('/')
            }else{
                alert('등록이 실패되었습니다.')
            }
        }catch(error){
            console.log(error)
        }
    }
return(
        <div className="write-container">
            <h2>새 게시글 작성</h2>
            
            <div className="write-form"> 
                <div>
                    <label htmlFor="title">제목</label>
                    <input 
                        type="text" 
                        id="title"
                        name="title" 
                        value={postdata.title} 
                        onChange={doWrite}
                        placeholder="게시글 제목을 입력하세요"
                    />
                </div>
                
                <div>
                    <label htmlFor="content">내용</label>
                    <textarea 
                        id="content"
                        name="content" 
                        value={postdata.content} 
                        onChange={doWrite}
                        rows="15"
                        placeholder="여기에 게시글 내용을 작성하세요"
                    />
                </div>
                <div>
                     작성자<input id="writer" name="writer" value={postdata.writer} readOnly/>
                </div>
                <div className="button-group-write">
                    {/* doSubmit은 button의 onClick 이벤트로 연결 */}
                    <button onClick={doSubmit} className="btn-submit">글등록</button> 
                    <button onClick={() => togo('/')} className="btn-cancel">취소</button>
                </div>
            </div>
        </div>
    )
}