let cart = [];

async function loadProducts() {
    let res = await fetch("http://localhost:3000/products");
    let products = await res.json();

    let container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(p => {
        container.innerHTML += `
        <div class="bg-white rounded shadow p-5">
            <h2 class="text-xl font-bold">${p.title}</h2>
            <p class="text-gray-600">₱${p.price}</p>
            <button onclick='addToCart(${JSON.stringify(p)})'
                class="bg-blue-600 text-white px-4 py-2 rounded mt-3 w-full">Add to Cart</button>
        </div>`;
    });
}
loadProducts();

function addToCart(product) {
    cart.push(product);
    document.getElementById("cart-count").innerText = cart.length;
}

async function checkout() {
    let total = cart.reduce((a, b) => a + b.price, 0);

    let res = await fetch("http://localhost:3000/pay/gcash", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total })
    });

    let data = await res.json();
    if (data.link) window.location.href = data.link;
}
