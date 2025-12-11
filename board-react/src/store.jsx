import {create} from 'zustand'

export const useGlobal = create((set)=>({
    userid: '',
    username:'', 
    serverPath:'http://localhost:8000',
    setUserid:(x)=>set({userid:x}),
    setUsername:(x)=>set({username:x}),
    setServerPath:(x)=>set({serverPath:x})
}))