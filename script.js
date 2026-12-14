//-------------------1-------------
// let student={
//     name:"tako",
//     age: 18,
//     course: "javascript",
//     isActive: true,
// };

// const button = document.getElementById("myBtn");
// const info = document.getElementById("result");

// button.addEventListener("click",function(){
//     for(let key in student){
//         info.textContent += key + "--" + student[key] + " ";
//     }
// });


//----------2----------
// let user={
//     name:"giorgi",
//     age:20,
// };

// const button = document.getElementById("age");
// const change = document.getElementById("change");

// button.addEventListener("click",function(){
//     user.age = 21;
//     change.textContent = user.age;
// });



//--------------3---------
// let count = 0;

// const countEelement = document.getElementById("count")
// const plus = document.getElementById("plus")
// const minus = document.getElementById("minus")

// plus.addEventListener("click", function(){
//     count++;
//     countEelement.textContent = count;
// });

// minus.addEventListener("click",function(){
//     if(count > 0){
//         count--;
//         countEelement.textContent = count;
//     }
// });



//-----------4--------
// let user={
//     name:"tako",
//     sayhello(){
//         console.log("hello" + this.name)
//     }
// }
// user.sayhello()



//--------5------
// const input = document.getElementById("name");
// const button = document.getElementById("myBtn");
// const result = document.getElementById("result");

// button.addEventListener("click", function(){
//     result.textContent = "გამარჯობა, " + input.value;
// });


//---------6------------
// function sayHello() {
//     console.log("გამარჯობა!");
// }

// function greet(callback) {
//     callback();
// }

// greet(sayHello);




//-----------------7------------

// let user ={
//     name:"tako",
//     age:18,
//     city:"gori"
// }

// const button = document.getElementById("button");
// const changeCity = document.getElementById("changeCity");
// const info = document.getElementById("result");


// button.addEventListener("click", function(){
//     info.textContent = " ";

//     for(let key in user){
//         info.textContent += key + "--" + user[key] + " ";
//     }
// });


// changeCity.addEventListener("click", function() {
//     user.city = "tbilisi";

//     info.textContent = "";

//     for (let key in user) {
//         info.textContent += key + " -- " + user[key] + " ";
//     }
// });




//----------8----------

// let student = {
//     name:"dito",
//     age:18,
//     course:"Economy",
//     isActive: true,
// }

// const button = document.getElementById("button");
// const info = document.getElementById("result");

// button.addEventListener("click", function() {
//     info.textContent = "";

//     for (let key in student) {
//         info.textContent += key + " -- " + student[key] + " ";
//     }
// });


