

let firstname=document.querySelector("#first-name")
let lastname=document.querySelector("#last-name")
let email=document.querySelector("#email")
let password=document.querySelector("#password")
let registerbtn=document.querySelector("#register")
registerbtn.onclick=function(e){
    e.preventDefault()
   
if(firstname.value===""||lastname.value===""||email.value===""||password.value===""){
    alert("Please Complete Data")
}
else{
     alert("Acount Created Succssefully")
    localStorage.setItem("firstname",firstname.value)
    localStorage.setItem("lastname",lastname.value)
    localStorage.setItem("email",email.value)
    localStorage.setItem("password",password.value)
   
    setTimeout(()=>{
        window.location="login.html"
    },1500)
}
}
