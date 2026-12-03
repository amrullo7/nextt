"use client"
import { useTodo } from '@/app/store/todostore'
import { Button } from '@/components/ui/button'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

const Pagebyid = () => {
    const { id } = useParams<{ id: string }>()
        let queryclient=useQueryClient()
    
    const getid = useTodo((state) => state.getdatabyid)
    const { data } = useQuery({
        queryKey:['task',id],
        queryFn: () => getid(Number(id)),
        enabled: Boolean(id),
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

    
    console.log(data);
  return (
    <div>
{data?.name}
{data?.description}
{data?.images.map((e)=>
{
    return <div>
        <img src={e.url} alt="" />
    </div>
})}

<form onSubmit={handleAdd}>
            <input type="text" defaultValue={data?.name} name="name" id="" />
            <input type="text" defaultValue={data?.description} name="desc" id="" />
            <select defaultValue={data?.priority} name="priora" id="">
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
    </div>
  )
}

export default Pagebyid