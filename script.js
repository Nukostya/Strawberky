const cartWrapper = document.querySelector(".cart-wrapper");
//console.log(cartWrapper)
window.addEventListener("click", function(event) {
    if(event.target.hasAttribute("data-cart")) {
        const card = event.target.closest(".product__card");
        const productInfo = {
            id:  card.dataset.id,
            img: card.querySelector(".product__card-img").getAttribute("src"),
            title: card.querySelector(".product__card-title").innerText,
            baseprice: parseInt(card.querySelector(".price-item").dataset.baseprice, 10),
            number: parseInt(card.querySelector(".product__card-number").innerText, 10)
        }
       
        const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);
        //console.log(itemInCart)
        if (itemInCart) {
            const counterElement = itemInCart.querySelector(".product__card-number")
            const counterValue = Number(counterElement.innerText)
            //console.log(counterElement)
            const priceItemInCart = itemInCart.querySelector(".price-item")

            if(!counterElement || !priceItemInCart) {
                console.log("Ошибка: товар не найден")
            }
            let newQty = counterValue + productInfo.number
            counterElement.innerText = newQty
            //console.log(newQty)
            priceItemInCart.innerText = (productInfo.baseprice * newQty) + "₽"
        } else {

        

        const cartItemHTML = 
        `
        <div class="product__card" data-id="${productInfo.id}">
         <img src="${productInfo.img}" alt="${productInfo.title}" class="product__card-img" >
         <h2 class="product__card-title">${productInfo.title}</h2>
            <div class="product__card-wrapper">
                <button class="product__card-minus">-</button>
                <span class="product__card-number">${productInfo.number}</span>
                <button class="product__card-plus">+</button>
            </div>

                           
            <div class="product__card-price">
                <p class="price" >Цена:</p>
                <p class="price-item" data-baseprice="${productInfo.baseprice}">${productInfo.baseprice * productInfo.number}</p>
            </div>
                                
        <div/>
        `;
        cartWrapper.insertAdjacentHTML("beforeend", cartItemHTML);
        updateCartLogic()
        }

        card.querySelector(".product__card-number").innerText = "1";
        const priceItemInCard = card.querySelector(".price-item");
        priceItemInCard.innerText = priceItemInCard.dataset.baseprice + "₽"
    }
})










const allCards = document.querySelectorAll(".product__card")
allCards.forEach(card => {
    const btnMinus = card.querySelector(".product__card-minus");
    const btnPlus = card.querySelector(".product__card-plus");
    const number = card.querySelector(".product__card-number");
    const priceItem = card.querySelector(".price-item");
    //console.log (priceItem)


    let priceElement = card.querySelector("[data-baseprice]");
    //console.log(priceElement)
    let baseprice = parseInt(priceItem.dataset.baseprice, 10);
    //console.log(baseprice)
   let currentQty = parseInt(number.innerText, 10)

  function newCard() {
  number.innerText = currentQty;
  let newPrice = baseprice * currentQty;
  priceItem.innerText = newPrice + "₽"

    
   }  
    btnMinus.addEventListener("click", ()=> {
    

   if (currentQty > 1) {
      currentQty--;
      newCard()
      
  
   }
   });
   btnPlus.addEventListener("click", ()=>{
   currentQty++
   newCard()
   })

})

function updateCartLogic() {
    const cartCards = document.querySelectorAll(".cart-wrapper .product__card")
    if (cartCards.length === 0) {
        checkEmptyCart();
        updateTotalPrice();
        return
    }
    cartCards.forEach(card => {

    const btnMinus = card.querySelector(".product__card-minus");
    const btnPlus = card.querySelector(".product__card-plus");
    const number = card.querySelector(".product__card-number");
    const priceItem = card.querySelector(".price-item");
    let baseprice = parseInt(priceItem.dataset.baseprice, 10);
    
    const minusParent = btnMinus.parentNode
    const PlusParent = btnPlus.parentNode

    const newBtnMinus = btnMinus.cloneNode(true);
    const newBtnPlus = btnPlus.cloneNode(true);

    minusParent.replaceChild(newBtnMinus, btnMinus);
    PlusParent.replaceChild(newBtnPlus, btnPlus);

    newBtnMinus.addEventListener("click", () => {
        let currentQty = parseInt(number.innerText, 10)
        if (currentQty > 1) {
            currentQty--
            number.innerText = currentQty;
            priceItem.innerText = (baseprice * currentQty) + "₽"
            checkEmptyCart();
            updateTotalPrice(); 
        } else if (currentQty === 1) {
            card.remove()
            checkEmptyCart();
            updateTotalPrice();
        }
    })
    newBtnPlus.addEventListener("click", ()=> {
         let currentQty = parseInt(number.innerText, 10)
            currentQty++
            number.innerText = currentQty;
            priceItem.innerText = (baseprice * currentQty) + "₽"
            checkEmptyCart();
            updateTotalPrice(); 
        }
    )
    checkEmptyCart();
    updateTotalPrice(); 
})
}
function checkEmptyCart() {
    const cartCards = document.querySelectorAll(".cart-wrapper .product__card");
    const cartWrapper = document.querySelector(".cart-wrapper");
    const emptyMessage = document.querySelector(".empty-cart-message");

    if (!emptyMessage) {
        return
    }
    if (cartCards.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

function updateTotalPrice() {
    let total = 0;
    const cartCards = document.querySelectorAll(".cart-wrapper .product__card");
    cartCards.forEach(card => {
        const priceItem = card.querySelector(".price-item");
        if (priceItem) {
            let price = parseInt(priceItem.innerText, 10)
            if (!isNaN(price)) {
                total += price
            }
        }
    });

    const totalElement = document.querySelector(".total-price");
    if (totalElement) {
        totalElement.innerText = total + "₽";
    }
    return total;
}
updateCartLogic()

const mode = document.querySelector("#mode");
const body = document.querySelector("body");


function isDark() {
    return body.classList.toString().includes("dark")
} 
function loadTheme() {
    const saved = localStorage.getItem("darkTheme");
    if (saved === "true") {
        body.classList.toggle("dark");
    } else if (saved === "false") {
        body.classList.remove("dark");
    }
}
function saveTheme(isDarkMode) {
    localStorage.setItem("darkTheme", isDarkMode);
}
mode.addEventListener("click", () => {
    body.classList.toggle("dark")
    
    saveTheme(body.classList.contains("dark"));

})
loadTheme()