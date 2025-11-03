

let shop = {
    title:"Shoes",
    items:[
        {name:"Nike Air Shoes",description: "Comfortable running shoes",price:8000,img:"img/nike.jpeg"},
        {name:"Nike Signature",description: "Racing Shoes",price:5000,img:"img/nike3.jpeg"},
        {name:"Nike Air Jordan 1",description: "Comfortable running shoes",price:8000,img:"img/nike.jpeg"},
        {name:"Jordan Series 2",description: "Racing Shoes",price:5000,img:"img/nike3.jpeg"},
        {name:"Nike Comfort Shoes",description: "Comfortable running shoes",price:8000,img:"img/nike.jpeg"},
        {name:"Nike One Unit",description: "Racing Shoes",price:5000,img:"img/nike3.jpeg"},
    ]
}

for(let key in shop.items){
    //    console.log(shop.items[key].name);
       var main = document.getElementById("main");
       var card = document.createElement("div")
       card.classList.add("card")
       card.innerHTML=`
       <img src="${shop.items[key].img}" alt="">
       <h1>${shop.title}</h1>
       <h2>${shop.items[key].name}</h2>
       <p>${shop.items[key].description}</p>
       <h3>Price: ${shop.items[key].price}</h3>
    <button>Buy Now</button>
       `
       main.appendChild(card)   
       
}
       
