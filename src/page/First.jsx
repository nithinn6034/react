import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import { usercontext } from './Store';



function First() {
 const {dispatch}=useContext(usercontext )


  const [state,setState]=useState()
  async function display() {
     const res=await  axios.get('https://jsonplaceholder.typicode.com/users')
     console.log(res.data,"6555555555");
   dispatch(res.data)
     setState(res.data)
  }
  useEffect(()=>{
  display()
  },[])

 
  return (
    <div>
  {state?.map((li)=>(
    <div key={li.id}>
    <h3>{li.name}----- {li.email}</h3>,
    
    <h3></h3>
  </div>
  ))}
<Link to={'/second'}>dfdfdfdfdfdfdfdfdf</Link>
    </div>
  )
}

export default First

// {api.map((li)=>{
//    <>
//    <h3>{li.strMeal}</h3>
//    </>
// })}