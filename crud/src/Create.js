import React, { useState } from 'react'
import { Await, useNavigate } from 'react-router-dom'

const Create = () => {
  const[name,setName]=useState("")
  const[password,setPassword]=useState("")
  const[thi,setthi]=useState(false)
  const navi=useNavigate()
  const handleCreate=async(e)=>{
    e.preventDefault()

    await axios.post(API_URL,
      {
        firstname:name,
        secpassword:password,
        checked:thi

    })
    setName("")
    setPassword("")
    setthi(false)

    console.log("create succed")
    navi("/about")
  }
  return (
    <div>
      <form onSubmit={handleCreate}>
        <input
        type='text'
        value={name} 
        placeholder='Enter Ur Name'
        onChange={(f)=>setName(f.target.value)}
        />
        <br />
        <br />
        <input 
        type='password'
        value={password}
        placeholder='Enter Ur Password'
        onChange={(f)=>setPassword(f.target.value)}
        />
        <br />
        <br />
        <label>I Agree Term Conditions</label>
        <input
        type='checkbox'
        checked={thi}
        onClick={()=>setthi(!thi)}
        />
        <button type='submit'>save</button>

      </form>
    </div>
  )
}

export default Create
