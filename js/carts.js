// // let ProductsInCart = localStorage.getItem("productsincart")
// // let allProducts = document.querySelector(".products")

// // if(ProductsInCart){
// //     let item = JSON.parse(ProductsInCart) ;
// //     drawCartProducts(item);
// // }

// // function drawCartProducts(products){
// //     let y = products.map((item) => {
// //         return `
// //         <div class="product-item">
// //         <img class="product-item-img" src="${item.imgurl}" alt="">
// //         <div class="product-item-desc">
// //             <h2>${item.title}</h2>
// //             <p>${item.pragraph}</p>
// //             <span>${item.color}</span>
// //         </div>
// //         <div class="product-item-action">
// //          <button class="add-to-carrt" onClick="removeFromCart(${item.id})">Remove From Cart</button>
// //         </div>
// //     </div>
// //         `
// //     })
// //     allProducts.innerHTML = y;
// // }



// let ProductsInCart = localStorage.getItem("productsincart")
// let allproducts = document.querySelector(".photo-content")

// if(ProductsInCart){
//     let item = JSON.parse(ProductsInCart);
//     drawCartProducts(item);
// }

// function drawCartProducts(products){
//    let y = products.map((item)=>{
//         return `
//            <div class="col-6 my-2">
//             <div class="card1 "style="width: 60%; ">
//               <div class="img-div">
//                   <img src="${item.imgurl}" class="card-img-top">
//               </div>
//                 <div class="card-body info-div">
//                     <p>${item.name}</p>
//                     <span>${item.price}</span>
//                     <span>${item.category}</span>
//                     </div>
              
//                    <div class="btn-div">
//                      <button class="add-to-carrt btn btn-outline-primary" type="button" onClick="removeFromCart(${item.id})">Remove From Cart</button>
//                    </div>
//                 </div>
//             </div>
//         </div>
//         `
//     })
//     allproducts.innerHTML = `<div class="row">${y.join('')}</div>`;


// }

// let cartproductdiv=document.querySelector(".carts-products div")
// let badge=document.querySelector(".badge")
// let additem=localStorage.getItem("productsincart")? JSON.parse(localStorage.getItem("productsincart")):[]
// if(additem){
//     additem.map(item=>{
//         cartproductdiv.innerHTML+=`<span>${item.name}</span>` + `<small>${item.price}</small>`
//     })
//     badge.style.display="block"
//     badge.innerHTML=additem.length
// }



  
//  function addtocart(id) {
//     if (!localStorage.getItem("firstname")) {
//         window.location = "login.html";
//         return;
//     }

//     let choosenItem = products.find((item) => item.id === id);
//     cartproductdiv.innerHTML += `<span>${choosenItem.name}</span><small>${choosenItem.price}</small>`;
//     additem.push(choosenItem);
//     localStorage.setItem("productsincart", JSON.stringify(additem));
    
//     badge.style.display = "block";
//     badge.innerHTML = additem.length;
// }


 
    

// // ////////////////////////////////////////////////

// let shoppingcarticon=document.querySelector(".shopping-cart")
// let cartsproducts=document.querySelector(".carts-products")
// shoppingcarticon.addEventListener("click",opencart)
// function opencart(){
//     if(cartproductdiv.innerHTML!==""){
//         if(cartsproducts.style.display=="block"){
//             cartsproducts.style.display="none"
//         }
//         else{
//             cartsproducts.style.display="block"
//         }
//     }
// }
// let card=document.querySelectorAll(".card1")

 
//  function removeFromCart(id) {
//     // 1- شيل المنتج من الآري اللي في localStorage
//     let items = JSON.parse(localStorage.getItem("productsincart")) || [];
//     let updatedItems = items.filter(item => item.id !== id);
//     localStorage.setItem("productsincart", JSON.stringify(updatedItems));

//     // 2- عيد رسم الكروت تاني
//     drawCartProducts(updatedItems);

//     // 3- حدث البادچ (عدد العناصر)
//     badge.innerHTML = updatedItems.length;
//     if(updatedItems.length === 0){
//         badge.style.display = "none";
//     }
// }
let allproductsCart = document.querySelector(".photo-content");
let cart = JSON.parse(localStorage.getItem("productsincart")) || [];
let badge = document.querySelector(".badge");
let favItemsDiv = document.getElementById("fav-items");

// لو النسخة القديمة مش فيها quantity
cart.forEach(item => { if(!item.quantity) item.quantity = 1; });

// رسم الكروت
function drawCartProducts() {
    if(cart.length === 0){
        allproductsCart.innerHTML = "<p>Your cart is empty.</p>";
        updateBadge();
        updateTotal();
        return;
    }

    let html = cart.map(item => `
        <div class="col-md-6 col-12 mb-3"">
          <div class="card1" style="display:block; width:60%; border:1px solid #eaeaea; padding:10px; box-shadow:0 0 4px rgba(0,0,0,0.2);">
            <div class="img-div">
              <img src="${item.imgurl}" style="width:100%">
            </div>
            <div class="card-body">
              <p>${item.name}</p>
              <span>${item.price}</span>
              <span>${item.category}</span>
            </div>
            <div class="btn-div" style="display:flex; flex-direction:column; gap:5px; margin-top:10px;">
              <button onclick="decrease(${item.id})">−</button>
              <span id="qty-${item.id}">${item.quantity}</span>
              <button onclick="increase(${item.id})">+</button>
              <button onclick="removeItem(${item.id})">Remove</button>
              <button onclick="addToFav(${item.id})">♥</button>
            </div>
          </div>
        </div>
    `).join('');

    allproductsCart.innerHTML = `<div class="row">${html}</div>`;
    updateBadge();
    updateTotal();
}

// زيادة و نقصان الكمية
function increase(id){
    let item = cart.find(p => p.id === id);
    if(item){
        item.quantity++;
        localStorage.setItem("productsincart", JSON.stringify(cart));
        document.getElementById(`qty-${id}`).innerText = item.quantity;
        updateBadge();
        updateTotal();
    }
}

function decrease(id){
    let item = cart.find(p => p.id === id);
    if(item){
        item.quantity--;
        if(item.quantity <= 0){
            cart = cart.filter(p => p.id !== id);
        }
        localStorage.setItem("productsincart", JSON.stringify(cart));
        drawCartProducts();
    }
}

function removeItem(id){
    cart = cart.filter(p => p.id !== id);
    localStorage.setItem("productsincart", JSON.stringify(cart));
    drawCartProducts();
}

// تحديث البادج
function updateBadge() {
    if(cart.length > 0){
        badge.style.display = "block";
        let totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
        badge.innerText = totalQty;
    } else {
        badge.style.display = "none";
    }
}

// تحديث السعر الكلي
function updateTotal(){
    let total = cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
    document.getElementById("total-price").innerText = total;
}

// مفضلات
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
function addToFav(id){
    let item = cart.find(p => p.id === id);
    if(item && !favorites.some(f => f.id === id)){
        favorites.push(item);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        drawFavorites();
    }
}

function drawFavorites(){
    if(favorites.length === 0){
        favItemsDiv.innerHTML = "<p>No favorites yet.</p>";
        return;
    }

    let y = favorites.map(item => {
        return `
        <div class="col-md-6 col-12 my-2">
            <div class="card">
                <img src="${item.imgurl}" class="card-img-top">
                <div class="card-body">
                    <p>${item.name}</p>
                    <span>${item.price}</span><br>
                    <span>${item.category}</span><br>
                     <button onclick="removeFromFav(${item.id})" class="btn btn-danger btn-sm mt-2">Remove</button>
                  
                  
                </div>
            </div>
        </div>
        `;
    }).join('');

    favItemsDiv.innerHTML = `<div class="row justify-content-center">${y}</div>`;
}




// رسم الكارت عند التحميل
drawCartProducts();
drawFavorites();



function removeFromFav(id){
    favorites = favorites.filter(f => f.id !== id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    drawFavorites();
}
