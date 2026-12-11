"use client"
import React, { useActionState } from 'react'

import { reguser } from '../action/serveraction'

const page = () => {

    let [state ,formAction, isPending]= useActionState(reguser,{})

  return (
    <>
    <div>
        <form action={formAction}>
                <label> name</label>
                <input type='text' name='name' className='border-2 bg-amber-100 text-blue-400'/> <br/>

                <label> age</label>
                <input type='text' name='age' className='border-2 bg-amber-100 text-blue-400'/> <br/>

                <label> contact</label>
                <input type='text' name='contact' className='border-2 bg-amber-100 text-blue-400'/> <br/>

                <input type='submit' /> <br/>
        </form>

        <h1>{state?.d}</h1>
    </div>
    </>
  )
}

export default page