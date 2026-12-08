"use strict";
let a = 12;
let b = "dddd";
let c = true;
let d = [323, 43, 3, "jay"];
let e = ["anuj", 3];
console.log(a);
console.log(b);
console.log(c);
console.log(a);
var userroles;
(function (userroles) {
    userroles["admin"] = "admin";
    userroles["user"] = "user";
    userroles["superadmin"] = "superadmin";
})(userroles || (userroles = {}));
// string, number ,boolen
// array,tuble,enums
// any,unknows, void ,null , never
let g;
// let g:unknown
g = 55;
if (typeof g === "string") {
    console.log("string");
}
else {
    console.log("anu");
}
function userinfo(obj) {
    obj.name = "ali";
    // obj.email="fddffddf"
    // obj.age=55
    console.log(obj);
}
userinfo({ name: "dd", email: "eee", age: 544, gender: 'male' });
// class userdata {
//     "name"="mukul";
//     "age"=23;
//     "dpt"="cs"
// }
// let u1 = new userdata()
class userdata {
    name;
    batch;
    constructor(name, batch) {
        this.name = name;
        this.batch = batch;
        if (!batch) {
            this.batch = "none";
        }
    }
}
let u1 = new userdata("ali", "");
console.log(u1);
class home {
    size;
    constructor(size) {
        this.size = size;
        this.size = size;
    }
}
let h1 = new home("240*260");
console.log(h1);
