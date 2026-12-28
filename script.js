let cart = [];

function addToCart(name, price){

    let item = cart.find(product => product.name === name);

    if(item){

        item.quantity++;

    }else{

        cart.push({
            name:name,
            price:price,
            quantity:1
        });

    }

    updateCart();
}

function updateCart(){

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    let articles = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        articles += item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <div>
                <h3>${item.name}</h3>
                <p>${item.price} DA</p>
                <p>Quantité : ${item.quantity}</p>
            </div>

            <div class="buttons">

                <button class="plus"
                onclick="increaseQuantity(${index})">
                +
                </button>

                <button class="minus"
                onclick="decreaseQuantity(${index})">
                -
                </button>

                <button class="delete"
                onclick="removeItem(${index})">
                X
                </button>

            </div>

        </div>

        `;
    });

    document.getElementById("total").innerText = total;

    document.getElementById("articles").innerText = articles;

    document.getElementById("cart-count").innerText = articles;

    saveCart();
}

function increaseQuantity(index){

    cart[index].quantity++;

    updateCart();
}

function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    updateCart();
}

function removeItem(index){

    cart.splice(index,1);

    updateCart();
}


function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));
}

function loadCart(){

    let data = localStorage.getItem("cart");

    if(data){

        cart = JSON.parse(data);

        updateCart();
    }
}

loadCart();
function confirmOrder(){

    if(cart.length === 0){

        alert("Le panier est vide !");

        return;
    }

    alert("Commande confirmée avec succès ✅");

    cart = [];

    updateCart();

    localStorage.removeItem("cart");
}
function openModal(card) {
  const modal = document.getElementById("modal");
  const modalContent = document.getElementById("modalContent");

  modalContent.innerHTML = card.innerHTML; 
  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}
