const API_URL = '/api/products';
const productForm = document.getElementById('product-form');
const productList = document.getElementById('product-list');

/**
 * Fetches products from the API and renders them with a staggered animation.
 */
async function loadProducts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch data');
        const products = await response.json();

        productList.innerHTML = '';

        products.forEach((product, index) => {
            const card = createProductCard(product);
            productList.appendChild(card);

            // Staggered fade-in effect
            setTimeout(() => {
                card.classList.add('fade-in');
            }, index * 100); 
        });
    } catch (error) {
        console.error('Error:', error);
        productList.innerHTML = '<p class="error">Error loading products. Check server.</p>';
    }
}

/**
 * Creates a product card with an image, info, and action buttons.
 */
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Static placeholder image for visual consistency
    const placeholderImg = "https://via.placeholder.com/300x200?text=N-Negm+Product";

    card.innerHTML = `
        <img src="${placeholderImg}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <div class="card-actions">
            <button class="btn-edit" onclick="editProduct(${product.id})">Edit</button>
            <button class="btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
        </div>
    `;
    return card;
}

/**
 * CREATE: Handles form submission
 */
productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, price }),
        });

        if (response.ok) {
            productForm.reset();
            loadProducts();
        }
    } catch (error) {
        alert('Could not add product.');
    }
});

/**
 * DELETE: Handles product removal
 */
async function deleteProduct(id) {
    if (!confirm('Delete this product?')) return;
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (response.ok) loadProducts();
    } catch (error) {
        console.error('Delete error:', error);
    }
}

/**
 * UPDATE: Handles inline editing via prompt
 */
function editProduct(id) {
    const newName = prompt("Enter new product name:");
    const newPrice = prompt("Enter new price:");

    if (newName && newPrice) {
        updateProduct(id, { name: newName, price: parseFloat(newPrice) });
    }
}

async function updateProduct(id, data) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (response.ok) loadProducts();
    } catch (error) {
        console.error('Update error:', error);
    }
}

document.addEventListener('DOMContentLoaded', loadProducts);