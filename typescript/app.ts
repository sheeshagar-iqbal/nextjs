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