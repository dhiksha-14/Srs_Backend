const API_BASE_URL = 'http://localhost:8080/api';

// Global variables
let categories = [];
let products = [];
let warehouses = [];
let stockEntries = [];
let stockMovements = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // Display user info
    const userData = JSON.parse(user);
    updateUserInfo(userData);
    
    showSection('dashboard');
    loadAllData();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    document.getElementById('productSearch').addEventListener('input', filterProducts);
    document.getElementById('categoryFilter').addEventListener('change', filterProducts);
}

// Navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update navbar active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Find and activate the corresponding nav item
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        if (item.onclick && item.onclick.toString().includes(sectionName)) {
            item.classList.add('active');
        }
    });
    
    // Load section data
    switch(sectionName) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'categories':
            loadCategories();
            break;
        case 'products':
            loadProducts();
            break;
        case 'warehouses':
            loadWarehouses();
            break;
        case 'stock':
            loadStock();
            break;
        default:
            console.warn('Unknown section:', sectionName);
    }
}

// Refresh data function
function refreshData() {
    loadAllData();
    showNotification('Data refreshed successfully', 'success');
}

// Load all data
async function loadAllData() {
    try {
        await Promise.all([
            loadCategories(),
            loadProducts(),
            loadWarehouses(),
            loadStockEntries(),
            loadStockMovements()
        ]);
        updateDashboard();
    } catch (error) {
        console.error('Error loading data:', error);
        showNotification('Error loading data', 'danger');
    }
}

// API calls
async function apiCall(endpoint, method = 'GET', data = null) {
    const config = {
        method,
        headers: {
            'Content-Type': 'application/json',
        }
    };
    
    if (data) {
        config.body = JSON.stringify(data);
    }
    
    try {
        console.log(`Making ${method} request to ${API_BASE_URL}${endpoint}`, data);
        
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        
        console.log(`Response status: ${response.status}`);
        
        if (response.status === 204 || response.status === 200) {
            // Handle successful delete or empty response
            if (method === 'DELETE' || response.status === 204) {
                return { success: true };
            }
            
            const text = await response.text();
            return text ? JSON.parse(text) : [];
        }
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('API Error Response:', errorText);
            throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }
        
        const result = await response.json();
        console.log('API Response:', result);
        return result;
    } catch (error) {
        console.error('API call failed:', error);
        throw error;
    }
}

// Categories
async function loadCategories() {
    try {
        categories = await apiCall('/categories');
        displayCategories();
        updateCategorySelects();
    } catch (error) {
        console.error('Error loading categories:', error);
        categories = [];
    }
}

function displayCategories() {
    const tbody = document.getElementById('categoriesTable');
    tbody.innerHTML = '';
    
    if (categories.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="text-center text-muted">No categories found</td></tr>';
        return;
    }
    
    categories.forEach(category => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${category.categoryId}</td>
            <td>${category.categoryName}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-outline-primary" onclick="editCategory(${category.categoryId})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteCategory(${category.categoryId})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function updateCategorySelects() {
    const selects = ['categoryFilter', 'productCategory'];
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            const currentValue = select.value;
            select.innerHTML = selectId === 'categoryFilter' ? '<option value="">All Categories</option>' : '<option value="">Select Category</option>';
            
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.categoryId;
                option.textContent = category.categoryName;
                select.appendChild(option);
            });
            
            select.value = currentValue;
        }
    });
}

function showAddCategoryModal() {
    document.getElementById('categoryForm').reset();
    new bootstrap.Modal(document.getElementById('categoryModal')).show();
}

async function saveCategory() {
    const name = document.getElementById('categoryName').value.trim();
    
    if (!name) {
        showNotification('Please enter a category name', 'warning');
        return;
    }
    
    try {
        const categoryData = { categoryName: name };
        await apiCall('/categories', 'POST', categoryData);
        
        bootstrap.Modal.getInstance(document.getElementById('categoryModal')).hide();
        showNotification('Category added successfully', 'success');
        loadCategories();
    } catch (error) {
        console.error('Error saving category:', error);
        showNotification('Error saving category', 'danger');
    }
}

async function deleteCategory(id) {
    if (!confirm('Are you sure you want to delete this category?')) {
        return;
    }
    
    try {
        await apiCall(`/categories/${id}`, 'DELETE');
        showNotification('Category deleted successfully', 'success');
        loadCategories();
    } catch (error) {
        console.error('Error deleting category:', error);
        showNotification('Error deleting category', 'danger');
    }
}

// Products
async function loadProducts() {
    try {
        products = await apiCall('/products');
        displayProducts();
    } catch (error) {
        console.error('Error loading products:', error);
        products = [];
    }
}

function displayProducts() {
    const tbody = document.getElementById('productsTable');
    tbody.innerHTML = '';
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No products found</td></tr>';
        return;
    }
    
    products.forEach(product => {
        const categoryName = product.category ? product.category.categoryName : 'N/A';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.productId}</td>
            <td>${product.productName}</td>
            <td>${product.description || 'N/A'}</td>
            <td><span class="badge bg-primary">${categoryName}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-outline-primary" onclick="editProduct(${product.productId})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${product.productId})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filterProducts() {
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    
    let filteredProducts = products;
    
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.productName.toLowerCase().includes(searchTerm)
        );
    }
    
    if (categoryFilter) {
        filteredProducts = filteredProducts.filter(product => 
            product.category && product.category.categoryId == categoryFilter
        );
    }
    
    displayFilteredProducts(filteredProducts);
}

function displayFilteredProducts(filteredProducts) {
    const tbody = document.getElementById('productsTable');
    tbody.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No products found</td></tr>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const categoryName = product.category ? product.category.categoryName : 'N/A';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.productId}</td>
            <td>${product.productName}</td>
            <td>${product.description || 'N/A'}</td>
            <td><span class="badge bg-primary">${categoryName}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-outline-primary" onclick="editProduct(${product.productId})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${product.productId})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function showAddProductModal() {
    editingProductId = null;
    document.getElementById('productForm').reset();
    document.querySelector('#productModal .modal-title').textContent = 'Add Product';
    document.querySelector('#productModal .btn-primary').textContent = 'Save';
    updateCategorySelects();
    new bootstrap.Modal(document.getElementById('productModal')).show();
}

async function saveProduct() {
    const name = document.getElementById('productName').value.trim();
    const description = document.getElementById('productDescription').value.trim();
    const categoryId = document.getElementById('productCategory').value;
    
    if (!name || !categoryId) {
        showNotification('Please fill in all required fields', 'warning');
        return;
    }
    
    try {
        const category = categories.find(c => c.categoryId == categoryId);
        const productData = {
            productName: name,
            description: description,
            category: category
        };
        
        if (editingProductId) {
            // Update existing product
            await apiCall(`/products/${editingProductId}`, 'PUT', productData);
            showNotification('Product updated successfully', 'success');
        } else {
            // Create new product
            await apiCall('/products', 'POST', productData);
            showNotification('Product added successfully', 'success');
        }
        
        bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
        loadProducts();
    } catch (error) {
        console.error('Error saving product:', error);
        showNotification('Error saving product', 'danger');
    }
}

// Warehouses
async function loadWarehouses() {
    try {
        warehouses = await apiCall('/warehouses');
        displayWarehouses();
        updateWarehouseSelects();
    } catch (error) {
        console.error('Error loading warehouses:', error);
        warehouses = [];
    }
}

function displayWarehouses() {
    const tbody = document.getElementById('warehousesTable');
    tbody.innerHTML = '';
    
    if (warehouses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No warehouses found</td></tr>';
        return;
    }
    
    warehouses.forEach(warehouse => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${warehouse.warehouseId}</td>
            <td>${warehouse.name}</td>
            <td>${warehouse.location}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-outline-primary" onclick="editWarehouse(${warehouse.warehouseId})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteWarehouse(${warehouse.warehouseId})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function updateWarehouseSelects() {
    const selects = ['stockEntryWarehouse', 'stockMovementWarehouse'];
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            const currentValue = select.value;
            select.innerHTML = '<option value="">Select Warehouse</option>';
            
            warehouses.forEach(warehouse => {
                const option = document.createElement('option');
                option.value = warehouse.warehouseId;
                option.textContent = `${warehouse.name} - ${warehouse.location}`;
                select.appendChild(option);
            });
            
            select.value = currentValue;
        }
    });
}

function showAddWarehouseModal() {
    document.getElementById('warehouseForm').reset();
    new bootstrap.Modal(document.getElementById('warehouseModal')).show();
}

async function saveWarehouse() {
    const nameInput = document.getElementById('warehouseName');
    const locationInput = document.getElementById('warehouseLocation');
    
    if (!nameInput || !locationInput) {
        showNotification('Form elements not found', 'danger');
        return;
    }
    
    const name = nameInput.value.trim();
    const location = locationInput.value.trim();
    
    if (!name || !location) {
        showNotification('Please fill in all fields', 'warning');
        return;
    }
    
    try {
        const warehouseData = {
            name: name,
            location: location
        };
        
        const response = await fetch(`${API_BASE_URL}/warehouses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(warehouseData)
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to save warehouse: ${errorText}`);
        }
        
        const savedWarehouse = await response.json();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('warehouseModal'));
        if (modal) {
            modal.hide();
        }
        
        // Clear form
        document.getElementById('warehouseForm').reset();
        
        // Show success message
        showNotification('Warehouse added successfully', 'success');
        
        // Reload warehouses
        await loadWarehouses();
        
    } catch (error) {
        console.error('Error saving warehouse:', error);
        showNotification(`Error: ${error.message}`, 'danger');
    }
}

// Stock Management
async function loadStock() {
    await Promise.all([loadStockEntries(), loadStockMovements()]);
}

async function loadStockEntries() {
    try {
        stockEntries = await apiCall('/stockEntries');
        displayStockEntries();
    } catch (error) {
        console.error('Error loading stock entries:', error);
        stockEntries = [];
    }
}

async function loadStockMovements() {
    try {
        stockMovements = await apiCall('/stockMovements');
        displayStockMovements();
    } catch (error) {
        console.error('Error loading stock movements:', error);
        stockMovements = [];
    }
}

function displayStockEntries() {
    const tbody = document.getElementById('stockEntriesTable');
    tbody.innerHTML = '';
    
    if (stockEntries.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No stock entries found</td></tr>';
        return;
    }
    
    stockEntries.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.stockEntryId}</td>
            <td>${entry.product ? entry.product.productName : 'N/A'}</td>
            <td>${entry.warehouse ? entry.warehouse.name : 'N/A'}</td>
            <td><span class="badge bg-success">${entry.quantity}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function displayStockMovements() {
    const tbody = document.getElementById('stockMovementsTable');
    tbody.innerHTML = '';
    
    if (stockMovements.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No stock movements found</td></tr>';
        return;
    }
    
    stockMovements.forEach(movement => {
        const badgeClass = movement.movementType === 'IN' ? 'bg-success' : 'bg-warning';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${movement.movementId}</td>
            <td>${movement.product ? movement.product.productName : 'N/A'}</td>
            <td><span class="badge ${badgeClass}">${movement.movementType}</span></td>
            <td>${movement.quantity}</td>
        `;
        tbody.appendChild(row);
    });
}

function updateProductSelects() {
    const selects = ['stockEntryProduct', 'stockMovementProduct'];
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            const currentValue = select.value;
            select.innerHTML = '<option value="">Select Product</option>';
            
            products.forEach(product => {
                const option = document.createElement('option');
                option.value = product.productId;
                option.textContent = product.productName;
                select.appendChild(option);
            });
            
            select.value = currentValue;
        }
    });
}

function showAddStockEntryModal() {
    document.getElementById('stockEntryForm').reset();
    updateProductSelects();
    updateWarehouseSelects();
    new bootstrap.Modal(document.getElementById('stockEntryModal')).show();
}

function showAddStockMovementModal() {
    document.getElementById('stockMovementForm').reset();
    updateProductSelects();
    updateWarehouseSelects();
    new bootstrap.Modal(document.getElementById('stockMovementModal')).show();
}

async function saveStockEntry() {
    const productId = document.getElementById('stockEntryProduct').value;
    const warehouseId = document.getElementById('stockEntryWarehouse').value;
    const quantity = document.getElementById('stockEntryQuantity').value;
    
    if (!productId || !warehouseId || !quantity) {
        showNotification('Please fill in all fields', 'warning');
        return;
    }
    
    try {
        const product = products.find(p => p.productId == productId);
        const warehouse = warehouses.find(w => w.warehouseId == warehouseId);
        
        const stockEntryData = {
            product: product,
            warehouse: warehouse,
            quantity: parseInt(quantity)
        };
        
        await apiCall('/stockEntries', 'POST', stockEntryData);
        
        bootstrap.Modal.getInstance(document.getElementById('stockEntryModal')).hide();
        showNotification('Stock entry added successfully', 'success');
        loadStockEntries();
    } catch (error) {
        console.error('Error saving stock entry:', error);
        showNotification('Error saving stock entry', 'danger');
    }
}

async function saveStockMovement() {
    const productId = document.getElementById('stockMovementProduct').value;
    const warehouseId = document.getElementById('stockMovementWarehouse').value;
    const movementType = document.getElementById('stockMovementType').value;
    const quantity = document.getElementById('stockMovementQuantity').value;
    
    if (!productId || !warehouseId || !movementType || !quantity) {
        showNotification('Please fill in all fields', 'warning');
        return;
    }
    
    try {
        const product = products.find(p => p.productId == productId);
        const warehouse = warehouses.find(w => w.warehouseId == warehouseId);
        
        const stockMovementData = {
            product: product,
            warehouse: warehouse,
            movementType: movementType,
            quantity: parseInt(quantity)
        };
        
        await apiCall('/stockMovements', 'POST', stockMovementData);
        
        bootstrap.Modal.getInstance(document.getElementById('stockMovementModal')).hide();
        showNotification('Stock movement added successfully', 'success');
        loadStockMovements();
    } catch (error) {
        console.error('Error saving stock movement:', error);
        showNotification('Error saving stock movement', 'danger');
    }
}

// Dashboard
function loadDashboard() {
    updateDashboard();
}

function updateDashboard() {
    document.getElementById('totalCategories').textContent = categories.length;
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('totalWarehouses').textContent = warehouses.length;
    document.getElementById('totalStock').textContent = stockEntries.length;
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show notification`;
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

// Edit and delete functions
let editingProductId = null;

function editProduct(id) {
    const product = products.find(p => p.productId === id);
    if (!product) {
        showNotification('Product not found', 'danger');
        return;
    }
    
    editingProductId = id;
    document.getElementById('productName').value = product.productName;
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('productCategory').value = product.category ? product.category.categoryId : '';
    
    document.querySelector('#productModal .modal-title').textContent = 'Edit Product';
    document.querySelector('#productModal .btn-primary').textContent = 'Update';
    
    updateCategorySelects();
    new bootstrap.Modal(document.getElementById('productModal')).show();
}

function editCategory(id) {
    showNotification('Edit functionality coming soon', 'info');
}

function editWarehouse(id) {
    showNotification('Edit functionality coming soon', 'info');
}

async function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }
    
    try {
        await apiCall(`/products/${id}`, 'DELETE');
        showNotification('Product deleted successfully', 'success');
        loadProducts();
    } catch (error) {
        console.error('Error deleting product:', error);
        showNotification('Error deleting product', 'danger');
    }
}

async function deleteWarehouse(id) {
    if (!confirm('Are you sure you want to delete this warehouse?')) {
        return;
    }
    
    try {
        await apiCall(`/warehouses/${id}`, 'DELETE');
        showNotification('Warehouse deleted successfully', 'success');
        loadWarehouses();
    } catch (error) {
        console.error('Error deleting warehouse:', error);
        showNotification('Error deleting warehouse', 'danger');
    }
}

// Authentication functions
function updateUserInfo(userData) {
    document.getElementById('userName').textContent = userData.username;
    document.getElementById('welcomeUser').textContent = userData.username;
    updateDateTime();
}

function updateDateTime() {
    const now = new Date();
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit' };
    
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', dateOptions);
    document.getElementById('currentTime').textContent = now.toLocaleTimeString('en-US', timeOptions);
    
    // Update every minute
    setTimeout(updateDateTime, 60000);
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    }
}