import axios from "axios"
import { create } from "zustand"

let api="https://to-dos-api.softclub.tj/"

export const useTodo=create(()=>({
    getdata:async()=>{
        try {
            let {data}=await axios.get(api+'api/todos')
            return data.data
        } catch (error) {
            console.error(error);
            
        }
    },
    deletedata:async(id:number)=>{
        try {
            await axios.delete(api+`api/todos/${id}`)
        } catch (error) {
            console.error(error);
            
        }
    },
    deleteimg:async(id:number)=>{
        try {
            await axios.delete(api+`api/todos/images/${id}`)
        } catch (error) {
            console.error(error);
            
        }
    },
    editstatus:async(id:number)=>{
        try {
            await axios.patch(api+`api/todos/${id}/status`)
        } catch (error) {
            console.error(error);
            
        }
    },
    getusers:async()=>{
        try {
            let {data}=await axios.get(api+'api/users')
            return data.data
        } catch (error) {
            console.error(error);
            
        }
    },
    adddata:async(user:FormData)=>{
        try {
            await axios.post(api+'api/todos',user)
        } catch (error) {
            console.error(error);
            
        }
    },
    getdatabyid:async(id:number)=>{
        try {
            let {data}=await axios.get(api+'api/todos/'+id)
            return data
        } catch (error) {
            console.error(error);
            
        }
    }
    
}))