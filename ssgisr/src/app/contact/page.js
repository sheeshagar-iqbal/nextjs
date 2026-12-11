import React from 'react'

async function getdata(){
    let data =await fetch('https://jsonplaceholder.typicode.com/posts',{
        next:{
            revalidate:60
        }
    })

     
    let res =await data.json()
    console.log(res);
    
    return res
}



const page = async() => {
     let res = await getdata()
  return (
    <div>
      <h1>isr page</h1>
      {
        res.map(e=>(
            <div>
                <li>
                    {e.id}
                </li>
                <li>
                    {e.title}
                </li>
                <li>
                    {e.body}
                </li>
            </div>
        ))
      }
    </div>
  )
}

export default page