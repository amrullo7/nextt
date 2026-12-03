
'use client'
import { Button } from '@/components/ui/button'
import { useTodo } from '../store/todostore'
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Link from 'next/link'

const Home = () => {
    let queryclient=useQueryClient()
    let gettodo=useTodo((state)=>state.getdata)
    const deletetodo=useTodo((state)=>state.deletedata)
    let deleteimg=useTodo((state)=>state.deleteimg)
    let delimg=useMutation({
        mutationFn:deleteimg,
        onSuccess:()=>{
            queryclient.invalidateQueries({queryKey:['todos']})
        }
    })
      
 
    
    let deleteuser=useMutation({
        mutationFn:deletetodo,
        onSuccess:()=>{
            queryclient.invalidateQueries({queryKey:['todos']})
        }
    })
    let {data}=useQuery({
        queryKey:["todos"],
        queryFn:gettodo
    })
    let changestatus=useTodo((state)=>state.editstatus)
    let editstatus=useMutation({
        mutationFn:changestatus,
        onSuccess:()=>{
            queryclient.invalidateQueries({queryKey:['todos']})
        }
    })
    let getusers=useTodo((state)=>state.getusers)
    let {data:data1}=useQuery({
        queryKey:['users'],
        queryFn:getusers
        
    })
    console.log(data);
    console.log(data1);
    let adddtask=useTodo((state)=>state.adddata)
    let adduser=useMutation({
        mutationFn:adddtask,
        onSuccess:()=>{
            queryclient.invalidateQueries(
            {queryKey:['todos']}
            )
        }
    })
function handleAdd(e:any) {
    e.preventDefault()
    let newtask=new FormData()
    newtask.append("name",e.target.name.value)
    newtask.append("description",e.target.desc.value)
    newtask.append("priority",e.target.priora.value)
    newtask.append("userId",e.target.user.value)
    for(let el of e.target.image.files){
        newtask.append("images",el)
    }
        adduser.mutate(newtask)
}

  return (
    <div>
        <form onSubmit={handleAdd}>
            <input type="file" multiple name="image" id="" />
            <input type="text" name="name" id="" />
            <input type="text" name="desc" id="" />
            <select name="priora" id="">
                <option value="">-</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
            <select name="user" id="">

            {data1?.map((e)=>{
                return <option value={e.id}>{e.name}</option>
            })}
            </select>
<Button type="submit">Add A Task</Button>
        </form>
        {data?.map((e)=>{
            return <div>
                <h1>{e.name}</h1>
                <p>{e.description}</p>
                <p>{e.isCompleted?"Active":"Inactive"}</p>
                {e.images.map((img)=>{
                    return <div className="">

                    <img src={img.url} alt="" />
                    <Button onClick={()=>delimg.mutate(img.id)}>Delete</Button>
                    </div>
                    
                })}
                <input type="checkbox" checked={e.isCompleted} onChange={()=>editstatus.mutate(e.id)}  name="" id="" />
                <Button className='bg-red-600' onClick={()=>deleteuser.mutate(e.id)}>Delete</Button>
               <Link href={`/home/${e.id}`}>
               <Button>Info</Button>
               
               </Link>
            </div>
        })}
    </div>
  )
}

export default Home