"use strict";
class RestaurantOrder {
    constructor() {
        this.products = [];
        this.status = "Esperando pedido...";
    }
    addProduct(product) {
        this.products.push(product);
    }
    getProducts() {
        return this.products;
    }
    getTotal() {
        let total = 0;
        for (let i = 0; i < this.products.length; i++) {
            total += this.products[i].price;
        }
        return total;
    }
    setStatus(newStatus) {
        this.status = newStatus;
    }
    getStatus() {
        return this.status;
    }
    clearOrder() {
        this.products = [];
        this.status = "Esperando pedido...";
    }
}
const order = new RestaurantOrder();
const productNameInput = document.getElementById("productName");
const productPriceInput = document.getElementById("productPrice");
const addButton = document.getElementById("addButton");
const orderList = document.getElementById("orderList");
const totalSpan = document.getElementById("total");
const statusText = document.getElementById("status");
const takeOrderButton = document.getElementById("takeOrderButton");
const sendKitchenButton = document.getElementById("sendKitchenButton");
const serveOrderButton = document.getElementById("serveOrderButton");
const payOrderButton = document.getElementById("payOrderButton");
function renderOrder() {
    orderList.innerHTML = "";
    const products = order.getProducts();
    for (let i = 0; i < products.length; i++) {
        const li = document.createElement("li");
        li.textContent = `${products[i].name} - $${products[i].price}`;
        orderList.appendChild(li);
    }
    totalSpan.textContent = order.getTotal().toString();
    statusText.textContent = order.getStatus();
}
addButton.addEventListener("click", () => {
    const name = productNameInput.value.trim();
    const price = Number(productPriceInput.value);
    if (name === "" || price <= 0 || isNaN(price)) {
        alert("Por favor ingresa un producto válido.");
        return;
    }
    order.addProduct({ name, price });
    productNameInput.value = "";
    productPriceInput.value = "";
    renderOrder();
});
takeOrderButton.addEventListener("click", () => {
    if (order.getProducts().length === 0) {
        alert("Primero agrega productos al pedido.");
        return;
    }
    order.setStatus("Pedido tomado por el mesero");
    renderOrder();
});
sendKitchenButton.addEventListener("click", () => {
    if (order.getProducts().length === 0) {
        alert("No hay pedido para enviar a cocina.");
        return;
    }
    order.setStatus("Pedido en cocina");
    renderOrder();
});
serveOrderButton.addEventListener("click", () => {
    if (order.getProducts().length === 0) {
        alert("No hay pedido para servir.");
        return;
    }
    order.setStatus("Pedido servido al cliente");
    renderOrder();
});
payOrderButton.addEventListener("click", () => {
    if (order.getProducts().length === 0) {
        alert("No hay pedido para pagar.");
        return;
    }
    order.setStatus("Pedido pagado. Proceso finalizado");
    renderOrder();
    setTimeout(() => {
        order.clearOrder();
        renderOrder();
    }, 2000);
});
renderOrder();
