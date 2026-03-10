interface Product {
  name: string;
  price: number;
}

class RestaurantOrder {
  private products: Product[] = [];
  private status: string = "Esperando pedido...";

  public addProduct(product: Product): void {
    this.products.push(product);
  }

  public getProducts(): Product[] {
    return this.products;
  }

  public getTotal(): number {
    let total = 0;
    for (let i = 0; i < this.products.length; i++) {
      total += this.products[i].price;
    }
    return total;
  }

  public setStatus(newStatus: string): void {
    this.status = newStatus;
  }

  public getStatus(): string {
    return this.status;
  }

  public clearOrder(): void {
    this.products = [];
    this.status = "Esperando pedido...";
  }
}

const order = new RestaurantOrder();

const productNameInput = document.getElementById("productName") as HTMLInputElement;
const productPriceInput = document.getElementById("productPrice") as HTMLInputElement;
const addButton = document.getElementById("addButton") as HTMLButtonElement;
const orderList = document.getElementById("orderList") as HTMLUListElement;
const totalSpan = document.getElementById("total") as HTMLSpanElement;
const statusText = document.getElementById("status") as HTMLParagraphElement;

const takeOrderButton = document.getElementById("takeOrderButton") as HTMLButtonElement;
const sendKitchenButton = document.getElementById("sendKitchenButton") as HTMLButtonElement;
const serveOrderButton = document.getElementById("serveOrderButton") as HTMLButtonElement;
const payOrderButton = document.getElementById("payOrderButton") as HTMLButtonElement;

function renderOrder(): void {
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