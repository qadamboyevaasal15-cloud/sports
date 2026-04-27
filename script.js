const categories = [
    { id: 1, name: "Poyabzal", icon: "fa-shoe-prints", count: 120 },
    { id: 2, name: "Kiyim", icon: "fa-tshirt", count: 85 },
    { id: 3, name: "Aksesuar", icon: "fa-stopwatch", count: 45 },
    { id: 4, name: "Sumka", icon: "fa-shopping-bag", count: 30 }
];

const products = [
    { id: 1, name: "Nike Air Max", category: "shoes", price: 1200000, oldPrice: 1500000, discount: 20, icon: "👟" },
    { id: 2, name: "Adidas Ultraboost", category: "shoes", price: 1400000, oldPrice: 1800000, discount: 22, icon: "👟" },
    { id: 3, name: "Nike Dri-FIT Futbolka", category: "clothes", price: 180000, oldPrice: 220000, discount: 18, icon: "👕" },
    { id: 4, name: "Puma Sport Shimp", category: "clothes", price: 250000, oldPrice: 300000, discount: 17, icon: "👕" },
    { id: 5, name: "Nike Sport Sumka", category: "accessories", price: 350000, oldPrice: 450000, discount: 22, icon: "🎒" },
    { id: 6, name: "Adidas Socks", category: "accessories", price: 45000, oldPrice: 55000, discount: 18, icon: "🧦" },
    { id: 7, name: "Reebok Classic", category: "shoes", price: 950000, oldPrice: 1200000, discount: 21, icon: "👟" },
    { id: 8, name: "Under Armour Shorts", category: "clothes", price: 280000, oldPrice: 350000, discount: 20, icon: "🩳" }
];

function renderCategories() {
    const grid = document.getElementById('categoryGrid');
    grid.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.name}')">
            <i class="fas ${cat.icon}"></i>
            <h4>${cat.name}</h4>
            <p>${cat.count} ta mahsulot</p>
        </div>
    `).join('');
}

function renderProducts(filter = 'all') {
    const grid = document.getElementById('productGrid');
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    grid.innerHTML = filtered.map(prod => `
        <div class="product-card" data-category="${prod.category}">
            <div class="product-image">
                ${prod.icon}
                ${prod.discount ? `<span class="discount">-${prod.discount}%</span>` : ''}
            </div>
            <div class="product-info">
                <h4>${prod.name}</h4>
                <div class="category">${prod.category}</div>
                <div class="price">
                    ${prod.price.toLocaleString()} so'm
                    ${prod.oldPrice ? `<span>${prod.oldPrice.toLocaleString()} so'm</span>` : ''}
                </div>
                <button class="btn-buy" onclick="buyProduct(${prod.id})">Sotib olish</button>
            </div>
        </div>
    `).join('');
}

function buyProduct(id) {
    const product = products.find(p => p.id === id);
    alert(`${product.name}\nNarx: ${product.price.toLocaleString()} so'm\n\nXaridni tasdiqlaysizmi?`);
}

function filterByCategory(categoryName) {
    const categoryMap = {
        'Poyabzal': 'shoes',
        'Kiyim': 'clothes',
        'Aksesuar': 'accessories',
        'Sumka': 'accessories'
    };
    const filter = categoryMap[categoryName] || 'all';
    renderProducts(filter);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        renderProducts(this.dataset.filter);
    });
});

document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const input = this.querySelector('input');
    const email = input.value;
    
    if (email) {
        alert(`Rahmat! ${email} manzili yangiliklar ro'yxatiga qo'shildi.`);
        this.reset();
    }
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

renderCategories();
renderProducts();