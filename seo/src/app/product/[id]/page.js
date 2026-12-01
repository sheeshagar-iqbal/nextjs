"use client"
import React, { useEffect } from 'react'

const pro =[
    {
        id:"1",
        item:"tv",
        description:"samsung"
    },
     {

        id:"2",
        item:"laptop",
        description:"hp laptop"
    },
     {
        id:"3",
        item:"moblie",
        description:"motorale"
    }
]

export async function generatemeta({params}) {
    const {id}=await params
    let product = pro.map((e)=> e.id==id) 
    pro.map((e)=>
    <>
    return {
        <>
        title: product? e.item: "product not fount",
        description: product? e.description: "descriptaion not fount"

        </>
    }
    </>
    )
}
useEffect(()=>{generatemeta()},[])

const page = () => {

  return (
    <div>page</div>
  )
}

export default page