// "use client"
import React from 'react'
import usermodel from '../database/model/user'
import dbconnect from '../database/dbconnection'

const page = () => {

    async function reguser(formData) {
        "use server"
       await dbconnect()
        const name = formData.get("name")
        const age = formData.get("age")
        const contact = formData.get("contact")
        // console.log("name",name);
        
        if(!name || !age || !contact){
            console.log("all feild require");

            return {message:" all feild require"}
            
        }else{
                console.log(formData);
             const  data= await usermodel.create({
                    name,age,contact
                })
                console.log(data);
                
        return { message:"form submitted"}
        }
        
        
    }

  return (
    <>
    <div>
        <form action={reguser}>
                <label> name</label>
                <input type='text' name='name' className='border-2 bg-amber-100 text-blue-400'/> <br/>

                <label> age</label>
                <input type='text' name='age' className='border-2 bg-amber-100 text-blue-400'/> <br/>

                <label> contact</label>
                <input type='text' name='contact' className='border-2 bg-amber-100 text-blue-400'/> <br/>

                <input type='submit' /> <br/>
        </form>
    </div>
    </>
  )
}

export default page