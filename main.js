if(localStorage.getItem("user")){
    document.querySelector(".nav-log").classList.add("add")
    document.querySelector(".nav").classList.add("remove");
}
else{
    document.querySelector(".nav-log").classList.add("remove")
    document.querySelector(".nav").classList.add("add");
}


let data = document.querySelector(".boxs");
// Make a request for a user with a given ID
axios.get('https://fakestoreapi.com/products')
.then(function (response) {
// handle success
// console.log(response.data);
let products = response.data;
for (let product of products){
    data.innerHTML += `
        <div class="box">
                        <div class="img">
                            <img src="${product.image}" alt="img">
                            <i class="fa-solid fa-info"></i>
                        </div>
                        <div class="data">
                            <h3>${product.title}</h3>
                            <p>${product.description}</p>
                            <div class="price">
                                <p>${product.price}$</p>
                                <p>4.5<i class="fa-solid fa-star"></i></p>
                            </div>
                            <div class="buy">
                                <button onclick = "buy(event)">Buy <i class="fa-solid fa-cart-shopping"></i></button>
                                <p>In Stock</p>
                            </div>
                        </div>
                    </div>`
}
})


let content =document.querySelector(".cart-content");
let count = document.querySelector(".cart-count"); // 0
function buy(e){
    e.preventDefault();
    let title = e.target.parentElement.parentElement.firstElementChild.textContent;
    let price = e.target.parentElement.parentElement.firstElementChild.nextElementSibling.nextElementSibling.firstElementChild.textContent.replace("$" , "");    

    axios.post("https://fakestoreapi.com/carts", {
        products : [{title : title , price : price}]
    })
    .then(function(response){
        console.log(response.data.products);
        
        let products = response.data.products;
        for (let product of products){
            content.innerHTML +=`
            <div class="Bla">
                <h3>Product Name:: ${product.title}</h3>
                <p>Price:: ${product.price}$</p>
            </div>
            `
        }
        let newCount = +count.textContent;
        let increase = ++newCount ;
        count.innerHTML =  increase;

    })
}




document.querySelector(".fa-cart-shopping").addEventListener("click",()=>{
    document.getElementById("cart").style.right="0";

})

document.querySelector(".fa-circle-xmark").addEventListener("click",()=>{
    document.getElementById("cart").style.right="-100%";
})

// for btn cart

let btnCart = document.querySelector(".btnCart ");

btnCart.addEventListener("click",()=>{
    document.getElementById("cart").style.right="0";

})


// for profile 

let profile = document.querySelector("#profileId");
let profileDesign = document.querySelector(".profile");

profile.addEventListener("click",()=>{
    profileDesign.style.right = "0"
})
document.querySelector(".sold").addEventListener("click",()=>{
        profileDesign.style.right = "-100%"

})
function imgChange (){
    
    let inputId = document.querySelector("#inpId").files[0];
    let reader = new FileReader();

    reader.onload = function(e){
        // حفظ الصوره في local Storage
        localStorage.setItem("userImg",e.target.result);
        
        document.querySelector("#imgId").src = e.target.result
    }
    reader.readAsDataURL(inputId);
}
window.addEventListener("DOMContentLoaded",()=>{
    let savedImg = localStorage.getItem("userImg");
    if(savedImg){
        document.querySelector("#imgId").src = savedImg;
    }
})
function RemoveImg(){
    localStorage.removeItem("userImg");
    document.querySelector("#imgId").src = "3.png"


}


let prof_data = {
    username : localStorage.getItem("user"),
    email : localStorage.getItem("Email"),
    phone : localStorage.getItem("phone"),
}
document.querySelector(".info").innerHTML = `
    <li>${prof_data.username}</li>
    <li>${prof_data.email}</li>
    <li>${prof_data.phone}</li>
`