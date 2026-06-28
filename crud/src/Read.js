import axios from 'axios'
import React, { useEffect, useState } from 'react'

import { API_URL } from './Api_urls'
import { useNavigate } from 'react-router-dom'

const Read = () => {
  const[data,setData]=useState([])

  const navi=useNavigate()
  /*
    firstname:name,
      secpassword:pa
            checked:thi
            a=10
            console.log(80)
  
  */

  const handleRead=async()=>{
    const total=await axios.get(API_URL)
    setData(total.data)

    


  }





  const handleDelete=async(id)=>{
    const total2=await axios.delete(`${API_URL}/${id}`)
    handleRead()

  }


  




  const updateUser=(h)=>{
    localStorage.setItem("ID",h.id)
    localStorage.setItem("name",h.firstname)
    localStorage.setItem("sec",h.secpassword)
    localStorage.setItem("checked",h.checked)
    navi("/update")

    
  }







  useEffect(()=>{
    handleRead()
  },[])




  
  



  return (
    <div>
        {data.map((h)=>{
          return(
            <div style={{backgroundColor:"gray"}} key={h.id}>

              <h3>{h.firstname}</h3>
              <h3>{h.secpassword}</h3>
              <h3>{h.checked?"yes":"no"}</h3>
              <button onClick={()=>handleDelete(h.id)}>delete</button>
               <button onClick={()=>updateUser(h)}>update</button>

              <br />
              <br />
            </div>
          )
        })}
      
    </div>
  )
}

export default Read