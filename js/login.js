

let password=document.querySelector("#password")
let email=document.querySelector("#email")
let getpassword=localStorage.getItem("password")
let getemail=localStorage.getItem("email")

let loginbtn=document.querySelector("#log-in")
loginbtn.onclick=function(e){
     e.preventDefault()
   if(password.value===""||email.value===""){
    alert("Please Complete Data")
   }
   else{
     if(getpassword&&getpassword.trim()===password.value&&getemail&&getemail.trim()===email.value){
        setTimeout(()=>{
            window.location="index.html"
        },1500)
    }
    else{
       alert("Your Passwod Or Email is Wrong")
    }
   }
}
