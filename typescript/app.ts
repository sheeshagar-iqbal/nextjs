let a:number=12;
let b:string="dddd";

let c:boolean= true;
let d:(number | string)[]=[323,43,3,"jay"]
let e:[string,number]=["anuj",3]
console.log(a);
console.log(b);
console.log(c);
console.log(a);

enum userroles {
    admin ="admin",
    user="user",
    superadmin="superadmin"
}
// string, number ,boolen
// array,tuble,enums
// any,unknows, void ,null , never

let g:any;
// let g:unknown

g=55
if(typeof g === "string"){
    console.log("string");
    
}else{
    console.log("anu");
    
}


// inference and annotation  -type

// type interface and alias

interface User{
    name:string,
    age:number,
    email:string,
    gender?:string
}

function userinfo(obj:User){
    obj.name="ali"
    // obj.email="fddffddf"
    // obj.age=55
    console.log(obj);
    
}

userinfo({name:"dd",email:"eee",age:544,gender:'male'})

interface admin extends User{
       dpt:"managemnet"
}


// add interface is same name so =  add on 

type value = number | string | boolean


// class userdata {
//     "name"="mukul";
//     "age"=23;
//     "dpt"="cs"

// }

// let u1 = new userdata()


class userdata {
    constructor(public name:string, public batch: string){
        if(!batch){
            this.batch="none"
        }
    }

}

let u1 = new userdata("ali","")
console.log(u1);


class home{
    constructor(public size:string){
        this.size = size
    }
}

let h1 = new home("240*260")
console.log(h1);
