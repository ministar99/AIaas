import { useEffect, useState } from "react"
import axios from 'axios'
                                          
export default function Home(){
    const [todo_list, setTodo_list] = useState([])
    const [todo, setTodo] = useState('')
    const [id, setId] = useState('')

    const doGet = async () => {
        try {
            const resp = await axios.get("http://127.0.0.1:8000/todo")
            setTodo_list(resp.data.todos)
        } catch (error) {
            console.error(error)
        }
    }
    const doSubmit = async()=>{
        const data = {id:id, item:todo}
        const resp = await axios.post("http://127.0.0.1:8000/todo",data)
        console.log(resp.data)
        doGet()
    }

    const doChange=(e)=>{
        setTodo(e.target.value)
    }
    const doChangeId=(e)=>{
        setId(e.target.value)
    }
    const doDelete=async (e)=>{
        console.log(e.target.id)
        const resp = await axios.delete('http://127.0.0.1:8000/todo/${e.target.id}')
        console.log(resp.data)
        doGet()
    }

    useEffect(() => {
        doGet()
    }, [])
    
    return(
        <>
        <div style={{border:"1px solid blue"}}>
            아이디 : <input type="text" onChange={doChangeId} value={id}/><br />
            아이템 : <input type="text" onChange={doChange} value={todo}/><br />
            <input type="submit" onClick={doSubmit} value="Add" />
        </div>
        <br /><br />
            <div style={{background:'yellow', border:'1px solid black'}}>
                {todo_list.map((x) => (
                    <p onClick={doDelete} id={x.id}>{x.item}</p>
                ))}
        </div>
        </>
    )
}