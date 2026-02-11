const products = [
  { id: 1, name: "Canon Camera, which is perfect ...", price: 499.99 },
  { id: 2, name: "DualSense Controller for PS5 ...", price: 69.99 },
  { id: 3, name: "DualShock Wireless Controller ...", price: 59.99 },
  { id: 4, name: "Nourishing For Hair Shampoo ...", price: 14.99 },
  { id: 5, name: "Premium Over-Ear Headphones ...", price: 89.99 },
  { id: 6, name: "Ocean Breeze Eau de Parfum ...", price: 39.99 },
  { id: 7, name: "Lightweight Nike Sport Shoes ...", price: 59.99 },
  { id: 8, name: "Stainless Steel Drink Bottle ...", price: 19.99 },
];

const userDetails = {
  email: "ilkin@example.com",
  address: "Baku",
};

const buttons = document.querySelectorAll(".add-to-cart");
const basketList = document.getElementById("basket-list");
const completeOrderBtn = document.getElementById("complete-order");
const toggleBasketBtn = document.getElementById("toggle-basket");

const basket = [];

function renderBasket() {
  if (!basketList) return;

  basketList.innerHTML = "";
  basket.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    basketList.appendChild(li);
  });
}

buttons.forEach((button, index) => {
  const product = products[index];

  button.addEventListener("click", () => {
    const event = new CustomEvent("basket:add", {
      detail: {
        user: userDetails,
        product: product,
      },
    });

    document.dispatchEvent(event);
  });
});

document.addEventListener("basket:add", (event) => {
  const { user, product } = event.detail;

  console.log("basket:add payload:", { product });

  basket.push(product);
  renderBasket();
});

if (completeOrderBtn) {
  completeOrderBtn.addEventListener("click", () => {
    if (basket.length === 0) {
      alert("Basket is empty!");
      return;
    }

    const orderEvent = new CustomEvent("order:completed", {
      detail: {
        user: userDetails,   
        items: [...basket],  
      },
    });

    document.dispatchEvent(orderEvent);

    alert("Sifariş uğurla tamamlandi");

    basket.length = 0;
    renderBasket();
  });
}

document.addEventListener("order:completed", (event) => {
  console.log("order:completed payload:", event.detail);
});

if (toggleBasketBtn && basketList) {
  toggleBasketBtn.addEventListener("click", () => {
    basketList.classList.toggle("hidden");
  });
}

// Optional: see order:completed payload
// document.addEventListener("order:completed", (event) => {
//   console.log("order:completed event payload:", event.detail);
// });

// Task: 

//Shopping site

// User-ler produktlardakı add to basket buttonuna kliklədikdə basket:add eventi işləyir və payloadda userin 

// emailini, adresini və səbətə əlavə olunan produktun datasını ötürür.
 
// Növbəti olaraq basket items siyahısının aşağısındakı complete order düyməsi klikləndikdə order:completed 

// eventi işləyir və ekrana sifariş uğurla tamamlandığına dair alert çıxır.
 
// Vizual olaraq saytda produktlar olan grid və altda səbətə əlavə olunmuş produktları göstərən siyahı var.

// btn.addEventListener("click", (e) => {
//     e.stopPropagation();
//     if (clickCount > 5) {
//         btn.setAttribute("disabled", true)
//         btn.classList.add("!bg-zinc-400")
//     }

//     console.log("Button clicked")
//     clickCount++
// })

// const userDetails = {
//     email: "ilkin@example.com",
//     adress: ""
// }