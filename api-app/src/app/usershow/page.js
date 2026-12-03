"use client"
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

const page = () => {
    const [data,setData]=useState([])
    const [oneuser,setOneuser]=useState()
    const [search,setSearch]=useState()
    // const navigate =useRouter()
   async function showdata(){
    const res=  await  fetch(`http://localhost:3000/api/product`)
    const user= await res.json()
    console.log(user.data);
    const userinfo = user.data
    setData(user.data)
    console.log(userinfo);
    
        
    }

   async function demo(id){
    // console.log(id);
    
    const data= await fetch(`http://localhost:3000/api/product/${id}`,{
      method:"DELETE"
    })
    const res =await data.json()
    console.log(res);

        showdata()

    
    }

    function update(item){
          setOneuser(item)
    }
    function frmhandler(e){
        let {name,value}=e.target
        
        setOneuser({...oneuser,[name]:value})
    }
     async function submitfrm(e){
        e.preventDefault()
        console.log(oneuser);
        let res = await fetch(`http://localhost:3000/api/product/${oneuser._id}`,{
            method:'PUT',
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify(oneuser)
        })
        let data =await res.json()
        console.log(data);
        setOneuser('')
        showdata()
        // navigate.push('/usershow')
        
    }
    function usersearch(e){
      e.preventDefault()
      console.log(search);
      
      
    }
    useEffect(()=>{
        showdata()
    console.log(oneuser);
    
        
        
    },[])
  return (
   
<>
  <div className="min-h-screen bg-slate-100 p-6 md:p-10">

    <div className="max-w-5xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            User Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage, search and update users
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
        <form onSubmit={usersearch} className="flex gap-3">
          <input
            type="search"
            placeholder="Search users..."
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border  text-blue-500 border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* User Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

        <table className="w-full text-left">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Age</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data?.map((item) => (
              <tr
                key={item._id}
                className="border-b border-slate-200 hover:bg-slate-50"
              >
                <td className="p-4 font-medium text-slate-700">
                  {item.name}
                </td>

                <td className="p-4 text-slate-600">
                  {item.age}
                </td>

                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => demo(item._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Delete
                    </button>

                    <button
                      type="button"
                      onClick={() => update(item)}
                      className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Update
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {data?.length === 0 && (
              <tr>
                <td colSpan="3" className="p-6 text-center text-slate-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      {/* Update Form */}
      {oneuser && (
        <div className="max-w-md mx-auto mt-8 bg-white p-7 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Update User
          </h2>

          <p className="text-slate-500 mb-6">
            Edit user information below
          </p>

          <form onSubmit={submitfrm}>

            <div className="mb-5">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Name
              </label>

              <input
                onChange={frmhandler}
                value={oneuser.name}
                name="name"
                type="text"
                className="w-full border  text-blue-500 border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Age
              </label>

              <input
                onChange={frmhandler}
                value={oneuser.age}
                name="age"
                type="number"
                className="w-full border  text-blue-500 border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
            >
              Save Changes
            </button>

          </form>
        </div>
      )}

    </div>
  </div>
</>

  )
}

export default page