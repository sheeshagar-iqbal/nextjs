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
