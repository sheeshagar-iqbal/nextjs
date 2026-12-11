import React from 'react'

const page =async ({params}) => {
    let {id,pid}=await params
  return (
    <div>contact-pid={pid}  id- {id}</div>
  )
}

export default page