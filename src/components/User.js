import { useState } from "react";

const  User = ((props)=> {
    const [count,setCount] = useState(0);
    return <div className="user-name">
       <h2> Name: {props.name}</h2>
        <h3>Location: {props.location}</h3>
         <h3>Count: {count}</h3>
    </div>
})

export default User;