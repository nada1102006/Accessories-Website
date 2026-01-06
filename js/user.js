// let userinfo=document.querySelector("#user-info")
// let userD=document.querySelector("#user")
// let links=document.querySelector("#links")
// if(localStorage.getItem("username")){
//     links.remove()
//     userinfo.style.display="flex"
//     userD.innerHTML=localStorage.getItem("username")
// }

// let logOutBtn=document.querySelector("#logout")

// logOutBtn.addEventListener("click",function(e){
//     e.preventDefault()
//     localStorage.clear()
//     setTimeout(()=>{
//         window.location="login.html"
//     },1500)
// })



let links=document.querySelector("#links")
let userinfo=document.querySelector("#user-info")
let user=document.querySelector("#user")
if(localStorage.getItem("firstname")){
    links.remove()
    userinfo.style.display="block"
    userinfo.style.display="flex"
    user.innerHTML=localStorage.getItem("firstname")
}

let logoutbtn=document.querySelector("#logout")
logoutbtn.addEventListener("click",function(e){
    e.preventDefault()
    localStorage.clear()
    setTimeout(() => {
        window.location="login.html"
    }, 1500);
    
})