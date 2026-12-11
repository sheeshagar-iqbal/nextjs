"use server"

import dbconnect from "../database/dbconnection"
import usermodel from "../database/model/user"

export async function reguser(previousState ,formData) {
    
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
                console.log(data,"data subitted");
                
        return { message:"form submitted",d : data.name}
        }
        
        
    }