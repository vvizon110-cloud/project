let products = [
    {
        id:1,
        title: "Гамбургер макси",
        image:"https://i.insider.com/5978dd159d09184a5c7d3223",
        price:120,
    },
    {
         id:2,
        title: "cheezeburger",
        image:"https://images.themodernproper.com/production/posts/2016/ClassicCheeseBurger_9.jpg?w=1200&h=1200&q=60&fm=jpg&fit=crop&dm=1749310239&s=463b18fc3bb51dc5d96e866c848527c4",
        price:150,
    },
   { 
    id:3,
        title: "miniburger",
        image:"https://cdn.yummy.co.id/content-images/images/20240116/ahVP7suwcUj9tRiZoBn47eFCmd4kTGb9-31373035333931373936d41d8cd98f00b204e9800998ecf8427e.jpg?x-oss-process=image/resize,w_388,h_388,m_fixed,x-oss-process=image/format,webp",
        price:150,}
]

let category = document.querySelector(".carts")
let show = products.map((data) =>
{
    return`
      <div class="cart">
                    <div class="cart-image">
                        <img src="${data.image}" alt="">
                       <span>420</span>
                    </div>
                    <b>${data.title}</b>
                    <p>Максимально толстый слой мяса</p>
                    <button>ЗАКАЗАТЬ</button>
                </div>`;
})
category.innerHTML = show

// --------------------------------------------------------------------------------------
let cart = document.getElementById("cart")
let close = document.getElementById("close")
let modal = document.querySelector(".modal")

cart.onclick = function() {
    modal.style.display = "block"
}

close.onclick 