import React, { useReducer } from 'react'

function Usereducer() {
    let initialvalue={
        value:0,
        // bgcolours:"green"
     color:"yellow"
        

            
    }
    function display(state,action){
         if(action=="inc"){
          return{value:state.value<10?state.value+1:state.value=0,bgcolours:"red",color:"black"}
         }
         else if(action=="kkk"){
           return{value:state.value>0?state.value-1:0,bgcolours:"brown"}

         }
         if(action=="zero"){
          return{value:state.value=0,bgcolours:"violet"}
         }

    }
    const [state,dispatch]=useReducer(display,initialvalue)

    
  return (
    <div>
      <h1 style={{backgroundColor:state.bgcolours,color:state.color}} >{state.value}</h1>
      <button onClick={()=>dispatch("kkk")}>decer</button>
     <button onClick={()=>dispatch("inc")} >incre</button> 
   
     <button onClick={()=>dispatch("zero")}>reset</button>
    </div>
  )
}

export default Usereducer
