const products = [
    {name: "Noutbuk", price: "7 200 000 so'm", icon: "💻"},
    {name: "Telefon", price: "5 450 000 so'm", icon: "📱"},
    {name: "Quloqchin", price: "650 000 so'm", icon: "🎧"},
    {name: "Smart Watch", price: "890 000 so'm", icon: "⌚"},
    {name: "Klaviatura", price: "520 000 so'm", icon: "⌨️"},
    {name: "Sichqoncha", price: "210 000 so'm", icon: "🖱️"},
    {name: "Planshet", price: "3 100 000 so'm", icon: "📱"},
    {name: "Karnay", price: "430 000 so'm", icon: "🔊"}
];

let cart = [];

const productList = document.getElementById("productList");

function showProducts(list) {
    productList.innerHTML = "";

    list.forEach((product) => {
        productList.innerHTML += `
            <div class="product">
                <div class="product-image">
                    ${product.icon}
                </div>

                <h3>${product.name}</h3>

                <p class="price">${product.price}</p>

                <button onclick="addToCart('${product.name}')">
                    Savatga qo'shish
                </button>
            </div>
        `;
    });
}

function addToCart(name) {
    cart.push(name);

    document.getElementById("cartCount").textContent =
        cart.length;
}

document.getElementById("cartButton").onclick = function() {
    alert(
        cart.length
        ? "Savatingiz: " + cart.join(", ")
        : "Savatingiz bo'sh!"
    );
};

document.getElementById("searchInput").oninput = function() {
    const value = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    showProducts(filtered);
};

showProducts(products);
