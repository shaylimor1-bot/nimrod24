
interface User{
id:number
name:string
username:string
email:string
}
import { useEffect ,useState } from "react"
function Users(){
const [users, setUsers]=useState<User[]>([])
useEffect(()=>{
async function fetchUsers() {
        const response=await fetch('https://jsonplaceholder.typicode.com/users')
        const data=await response.json() 
        setUsers(data)
        }        
        fetchUsers()
    },[])
    let userlist=users.map(user=>(
        <div key={user.id}>
        {user.name}
        {user.username}
        {user.email}</div>
))

return(
    <div>
        <h1>Users List</h1>
        <div>
            {userlist}
        </div>
            
        
    </div>
)
}
export default Users








