import React, { useReducer } from 'react'
import { createContext } from 'react'
export const usercontext=createContext()
function Store({children}) {
  let intialvalue={
    userinfo:null
  }
  function display(state,action){
console.log("action valueeeeee",action);
return{userinfo:action}

  }
  const [state,dispatch]=useReducer(display,intialvalue)
  console.log("final vle",state.userinfo);
  
  return (
    
      <usercontext.Provider  value={{dispatch,futura:state.userinfo}}>
{children}
      </usercontext.Provider>
   
  )
}

export default Store
