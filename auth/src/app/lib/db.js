import mongoose from "mongoose";


async function dbconnect() {
    await mongoose.connect('mongodb://127.0.0.1:27017/authnext')
    .then(res=>console.log('dbconnect successfully')    )
    .catch(err=>console.log('db not connect', err)    )
}

export default dbconnect;