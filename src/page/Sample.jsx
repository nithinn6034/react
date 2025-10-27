import React, { useEffect, useState } from 'react'
import axios from 'axios'
function Sample() {
  let [api,setApi]=useState([])
  async function meals() {

    let database = await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?f=a')
      console.log("222222222222222222",database.data.meals);
      setApi(database.data.meals)
  }
useEffect(() => {
  meals()
}, [ ])
console.log(api);


  return (
    <div>
   

   {/* {api.map((li)=>{
   <>
   <h3>{li.strMeal}</h3>
   </>
})} */}
   {api.map((li) => (
   <div key={li.idMeal}>
     <h3>{li.strMeal}....{li.strCategory}</h3>
     
   </div>
))}
    </div>
  )
}

export default Sample
