


let links=document.querySelector("#links")
let userinfo=document.querySelector("#user-info")
let user=document.querySelector("#user")
if(localStorage.getItem("firstname")){
    links.remove()
    userinfo.style.display="block"
      userinfo.style.display = "flex"; 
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









let allproducts=document.querySelector(".photo-content")
let products=[
    {
        id:1,
        name:"Gold Nail Bracelet" ,
        price:"100$" ,
       category:"Bracelets" ,
       imgurl:"photo/IMG_٢٠٢٤٠٩١٤_٠٣٥٠٣٦_6.jpg"
    },
       {
        id:2,
        name:"Set of Diamond-Studded Gold Bracelets" ,
        price:"100$" ,
       category:"Jewelry Sets" ,
       imgurl:"photo/Bracelets-Stainless-Steel-2743.jpg"

    },
      {
        id:3,
        name:"Gold Nail Bangle" ,
        price:"100$" ,
       category:"Gold Bracelets" ,
       imgurl:"photo/1718990450temp602364353212818180.png"

    },
    {
        id:4,
        name:"Rose Gold Butterfly Bangle" ,
        price:"200$" ,
       category:"Bracelets" ,
       imgurl:"photo/137-1.jpg"

    },
   {
        id:5,
        name:" Butterfly and Crystal Gold Bangle" ,
        price:"150$" ,
       category:"Bracelets" ,
       imgurl:"photo/images (18).jpg"

    },
     {
        id:6,
        name:" Two-Tone Charm Bangle" ,
        price:"290$" ,
       category:"Bracelets" ,
       imgurl:"photo/IMG_٢٠٢٤٠٩٢٥_٠١٥٩١٩_7.jpg"

    },
      {
        id:7,
        name:"Butterfly & Pearl Chain Bracelet" ,
        price:"500$" ,
       category:"Bracelets" ,
       imgurl:"photo/images (19).jpg"

    },
      {
        id:8,
        name:" Cubana Link with Zirconia Bangle" ,
        price:"500$" ,
       category:"Bracelets" ,
       imgurl:"photo/images (20).jpg"

    },
      {
        id:9,
        name:" Three-Butterfly Charm Bracelet" ,
        price:"500$" ,
       category:"Bracelets" ,
       imgurl:"photo/images (21).jpg"

    },
      {
        id:10,
        name:"Butterfly & Pearl Drop Necklace" ,
        price:"150$" ,
       category:" Necklaces" ,
       imgurl:"photo/999c0a5990.jpeg.240x240.jpeg"

    },
      {
        id:11,
        name:"Four-Leaf Clover Link Necklace" ,
        price:"100$" ,
       category:" Necklaces" ,
       imgurl:"photo/2024-06-23-6678123dce836.png"

    },
      {
        id:12,
        name:" Simple Heart Pendant Necklace" ,
        price:"100$" ,
       category:" Necklaces" ,
       imgurl:"photo//147890467-400x300.jpeg"

    },
      {
        id:13,
        name:" Gold Clover & Circle Necklace" ,
        price:"300$" ,
       category:"Necklaces" ,
       imgurl:"photo/1718980369temp1340451955123028852.png"

    },
      {
        id:14,
        name:"Delicate Gold Link Chain" ,
        price:"300$" ,
       category:"Necklaces" ,
       imgurl:"photo/1753398671temp6851562671534216136.png"

    },
     {
        id:15,
        name:" Double-Layer Star Charm Necklace" ,
        price:"300$" ,
       category:"Necklaces" ,
       imgurl:"photo/1753541190temp7899792870185594450.png"

    },
     {
        id:16,
        name:"Star & Moon Layered Necklace" ,
        price:"400$" ,
       category:"Necklaces" ,
       imgurl:"photo/1717761237temp3598548591744126461.png"

    },
     {
        id:17,
        name:" Floral Pendant Necklace with Zirconia" ,
        price:"250$" ,
       category:"Necklaces" ,
       imgurl:"photo/efd4e23e3a.jpg.240x240.jpg"

    },
     {
        id:18,
        name:"Emerald & Turquoise Layered Necklace" ,
        price:"300$" ,
       category:"Necklaces" ,
       imgurl:"photo/images (23).jpg"

    },
     {
        id:19,
        name:" Twisted Knot Bangle with Crystals" ,
        price:"100$" ,
       category:"Bracelets" ,
       imgurl:"photo/IMG_6519-1.jpg"

    },
     {
        id:20,
        name:"Heart and Paw Print Bangle" ,
        price:"100$" ,
       category:"Bracelets" ,
       imgurl:"photo/IMG_8061.jpg"

    },
     {
        id:21,
        name:" Infinity Symbol Two-Piece Bangle Set" ,
        price:"100$" ,
       category:"Bracelets" ,
       imgurl:"photo/xXpxlOAgvqjrCRqmhKbUB8lTR3H6U2FNlrDOwxS6.webp"

    },
     {
        id:22,
        name:"Bow Tie Ring with Crystals" ,
        price:"100$" ,
       category:"Rings" ,
       imgurl:"photo/img_1920x_67704f752ed198-36591155-48032055.jpg"

    },
     {
        id:23,
        name:"Solitaire Zirconia Gold Ring" ,
        price:"100$" ,
       category:"Rings" ,
       imgurl:"photo/IMG_٢٠٢٤٠٩١٢_١٦٠٥٥٥_18.jpg"

    },
     {
        id:24,
        name:" Golden Crown Ring" ,
        price:"100$" ,
       category:"Rings" ,
       imgurl:"photo/1720934819temp5228723480498170631.png" 

    },
     {
        id:25,
        name:"Intertwined Crystal Ring" ,
        price:"200$" ,
       category:"Rings" ,
       imgurl:"photo/rs00079-8.jpg" 

    },
     {
        id:26,
        name:"Leaf Design Ring with Crystals" ,
        price:"200$" ,
       category:"Rings" ,
       imgurl:"photo/S1982007315c34b6b9309cca4ec4821155.jpg_640x640q90.webp" 

    },
     {
        id:27,
        name:"Solitaire Diamond Ring" ,
        price:"200$" ,
       category:"Rings" ,
       imgurl:"photo/IMG_٢٠٢٤٠٩٢٣_٠٤٤٣٠٣_7.jpg" 

    },
    
]

function drawitems(){
    let y=products.map((item)=>{
        return`
                        <div class="col-md-4 col-12 mb-3">
                      <div class="card" style="width: 80%;">
                    <img src="${item.imgurl}" class="card-img-top">
                    <div class="card-body">
                        <p>${item.name}</p>
                        <span>${item.price}</span>
                        <br>
                        <span>${item.category}</span>
                        <br>
                        <i class="fas fa-heart fav"></i>
                        <button class="add-to-cart btn btn-outline-primary" type="button" onClick="addtocart(${item.id})">Add To Cart</button>

                    </div>
                </div>
                </div>
               
        `
    }).join('')
      allproducts.innerHTML = `<div class="row justify-content-center">${y}</div>`;
}
drawitems()



let cartproductdiv=document.querySelector(".carts-products div")
let badge=document.querySelector(".badge")
let additem=localStorage.getItem("productsincart")? JSON.parse(localStorage.getItem("productsincart")):[]
if(additem){
    additem.map(item=>{
        cartproductdiv.innerHTML+=`<span>${item.name}</span>` +  `<br> <br>`  +   `<small>${item.price}</small>` 
         
        cartproductdiv.style.background="grey"
        cartproductdiv.style.color="#fff"
    })
    badge.style.display="block"
    badge.innerHTML=additem.length
   
}








  
function addtocart(id) {
    if (!localStorage.getItem("firstname")) {
        window.location = "login.html";
        return;
    }

    let choosenItem = products.find((item) => item.id === id);

    let existing = additem.find(p => p.id === id);
    if(existing){
        existing.quantity++;
    } else {
        choosenItem.quantity = 1;
        additem.push(choosenItem);
    }

    cartproductdiv.innerHTML = "";
    additem.forEach(item => {
        cartproductdiv.innerHTML += `<span>${item.name} x${item.quantity}</span><small>${item.price}</small>`;
    });

    let totalQty = additem.reduce((acc, item) => acc + (item.quantity || 1), 0);
    badge.style.display = "block";
    badge.innerHTML = totalQty;

   
    localStorage.setItem("productsincart", JSON.stringify(additem));
}

function updateBadge() {
    let additem = localStorage.getItem("productsincart") ? JSON.parse(localStorage.getItem("productsincart")) : [];
    let totalQty = additem.reduce((acc, item) => acc + (item.quantity || 1), 0);
    badge.style.display = totalQty ? "block" : "none";
    badge.innerHTML = totalQty;
}

// استدعيها بعد رسم المنتجات
drawitems();
updateBadge();


 
    

// ////////////////////////////////////////////////

let shoppingcarticon=document.querySelector(".shopping-cart")
let cartsproducts=document.querySelector(".carts-products")
shoppingcarticon.addEventListener("click",opencart)
function opencart(){
    if(cartproductdiv.innerHTML!==""){
        if(cartsproducts.style.display=="block"){
            cartsproducts.style.display="none"
        }
        else{
            cartsproducts.style.display="block"
        }
    }
}


let addtocartbtn=document.querySelectorAll(".add-to-cart")
addtocartbtn.forEach(btn => {
    btn.addEventListener("click", function(e){
        if (!localStorage.getItem("firstname")) {
            // مش عامل تسجيل دخول
            alert("You must log in first!");
            window.location = "login.html";
            return;
        }
        // لو عامل تسجيل دخول
        btn.textContent = "Remove From Cart";
        btn.style.background = "grey";
        btn.style.color="#fff"
    });
});


let iconbtn=document.querySelectorAll(".fav")
iconbtn.forEach(icon => {
    icon.addEventListener("click", function(e){
        if (!localStorage.getItem("firstname")) {
            // مش عامل تسجيل دخول
            alert("You must log in first!");
            window.location = "login.html";
            return;
        }
        // لو عامل تسجيل دخول
        
        icon.style.color = "red";
    });
});


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


let searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function() {
    let query = this.value.toLowerCase().trim();

    let filteredProducts = products.filter(item => {
        return item.name.toLowerCase().includes(query) || 
               item.category.toLowerCase().includes(query);
    });

    drawFilteredItems(filteredProducts);
});

function drawFilteredItems(items) {
    let html = items.map(item => {
        return `
        <div class="col-4 my-2">
            <div class="card" style="width: 80%;">
                <img src="${item.imgurl}" class="card-img-top">
                <div class="card-body">
                    <p>${item.name}</p>
                    <span>${item.price}</span>
                    <br>
                    <span>${item.category}</span>
                    <br>
                    <i class="fas fa-heart fav"></i>
                    <button class="add-to-cart btn btn-outline-primary" type="button" onClick="addtocart(${item.id})">Add To Cart</button>
                </div>
            </div>
        </div>
        `;
    }).join('');

    allproducts.innerHTML = `<div class="row justify-content-center">${html}</div>`;
}












function renderCart() {
    let additem = localStorage.getItem("productsincart") ? JSON.parse(localStorage.getItem("productsincart")) : [];
    cartproductdiv.innerHTML = "";

    additem.forEach(item => {
        cartproductdiv.innerHTML += `
            <div class="cart-item" data-id="${item.id}">
                <span>${item.name}</span>
                <small>${item.price}</small>
                <div class="qty-control">
                    <button class="decrease">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="increase">+</button>
                </div>
            </div>
        `;
    });

    updateBadge(); // لتحديث العدد الكلي
    attachQtyListeners();
}

// نضيف event listener لأزرار + و -
function attachQtyListeners() {
    document.querySelectorAll(".increase").forEach(btn => {
        btn.addEventListener("click", function() {
            let id = this.closest(".cart-item").dataset.id;
            changeQuantity(id, 1);
        });
    });

    document.querySelectorAll(".decrease").forEach(btn => {
        btn.addEventListener("click", function() {
            let id = this.closest(".cart-item").dataset.id;
            changeQuantity(id, -1);
        });
    });
}

function changeQuantity(id, delta) {
    let additem = JSON.parse(localStorage.getItem("productsincart"));
    let item = additem.find(p => p.id == id);
    item.quantity += delta;
    if(item.quantity <= 0){
        additem = additem.filter(p => p.id != id); // لو الكمية 0 نحذف العنصر
    }
    localStorage.setItem("productsincart", JSON.stringify(additem));
    renderCart(); // إعادة رسم الـ Cart
}
