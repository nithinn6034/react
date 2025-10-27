import React, { useState } from 'react'

function Third() {
  const [data,setDate]=useState(
    // name:"",
    
  )
  
  function display () {
console.log(name,email,password);

  }
  return (
    <div>
      <input type="text" placeholder='name' onChange={(e)=>setName(e.target.value)} />
      <input type="email" placeholder='email' onChange={(e)=>setEmail(e.target.value)}/>
      <input type="password"  placeholder='pasword' onChange={(e)=>setPassword(e.target.value)}/>
      <button onClick={display} >hello</button>
    </div>
  )
}

export default Third
