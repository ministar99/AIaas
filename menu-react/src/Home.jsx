import { useEffect, useState } from "react"
import axios from "axios"



export default function Home(){
    const [menu_list, setMenu_list] = useState([])
    const [id, setId] = useState('')
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')

    const doGet = async () =>{
        try{
            const resp = await axios.get("http://127.0.0.1:8000/menu")
            setMenu_list(resp.data.menu)
        }catch (error){
            console.log(error)
        }
    }
    const doSubmit = async() =>{
    
        const data = { name:name, price:price }

        if (id) {
            const idToUpdate = parseInt(id)
            await axios.put(`http://127.0.0.1:8000/menu/${idToUpdate}`, {id: idToUpdate, ...data})
        } else {
            await axios.post("http://127.0.0.1:8000/menu", data)
        }
        
        setId('')
        setName('')
        setPrice('')

        doGet()
    }

    const doChangeName=(e) =>{
        setName(e.target.value)
    }
    const doChagnePrice=(e)=>{
        setPrice(e.target.value)
    }

    const doDelete=async(e) => {
        const idDelete = e.target.id
        console.log(idDelete)
        const resp = await axios.delete(`http://127.0.0.1:8000/menu/${e.target.id}`)
        console.log(resp.data)
        doGet()
    }
    
    const doUpdate=(item) =>{
        setId(String(item.id))
        setName(item.name)
        setPrice(String(item.price))
        
    }

    
    useEffect(()=> {
        doGet()
    },[])


    return(
        <>
        <div style={{border:"1px solid blue"}}>
            메뉴명: <input type="text" onChange={doChangeName} value={name}/><br />
            가격 : <input type="text" onChange={doChagnePrice} value={price}/> <br />
            <input type="submit" onClick={doSubmit} value="Add"></input>
        </div>
        <br/><br/>
        <div style={{background:'brown', border:'1px solid black'}}>
            {menu_list.map((x)=> (
                <p>{x.id} {x.name} {x.price}
                    <button onClick={() => doUpdate(x)} style={{marginleft : '10px'}}>수정</button>
                    <button onClick={(e)=>doDelete(e)} id={x.id} style={{marginleft : '10px'}}>삭제</button>
                </p>

            ))}
            
        </div>

        </>
    )
}