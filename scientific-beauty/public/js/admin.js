// Admin Dashboard logic using mock API layer

const Admin = {
  orders: [],
  products: [],
  activeTab: 'overview',

  async init() {
    this.setupListeners();
    await this.fetchData();
  },

  async fetchData() {
    try {
      // Use local API mock layers instead of fetch API
      this.orders = await API.getOrders();
      this.products = await API.getProducts();

      this.calculateMetrics();
      this.renderOrders();
      this.renderProducts();
    } catch (error) {
      console.error('Error fetching admin data:', error);
      showToast('Failed to load dashboard data.', 'error');
    }
  },

  calculateMetrics() {
    const totalSales = this.orders.reduce((sum, o) => sum + o.total, 0);
    const totalOrders = this.orders.length;
    const pendingOrders = this.orders.filter(o => o.status === 'Pending').length;
    const avgOrderVal = totalOrders > 0 ? Math.round(totalSales / totalOrders) : 0;

    document.getElementById('metric-sales').textContent = `₹${totalSales.toLocaleString()}`;
    document.getElementById('metric-orders').textContent = totalOrders;
    document.getElementById('metric-pending').textContent = pendingOrders;
    document.getElementById('metric-avg-value').textContent = `₹${avgOrderVal.toLocaleString()}`;
  },

  renderOrders() {
    const tbody = document.getElementById('admin-orders-tbody');
    if (!tbody) return;

    if (this.orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="padding: 3rem; color: var(--color-text-muted);">No orders recorded yet.</td></tr>`;
      return;
    }

    // Sort orders from newest to oldest
    const sortedOrders = [...this.orders].reverse();

    tbody.innerHTML = sortedOrders.map(o => `
      <tr>
        <td style="font-weight: 600;">#${o.id}</td>
        <td>${o.date} <br><span style="font-size: 0.8rem; color: var(--color-text-muted);">${o.time}</span></td>
        <td>
          <strong>${o.customer.name}</strong><br>
          <span style="font-size: 0.8rem; color: var(--color-text-muted);">${o.customer.phone}</span>
        </td>
        <td>
          <ul style="padding-left: 1rem; font-size: 0.85rem;">
            ${o.items.map(item => `<li>${item.name} (x${item.quantity})</li>`).join('')}
          </ul>
        </td>
        <td><strong>₹${o.total.toLocaleString()}</strong></td>
        <td>
          <select onchange="Admin.updateOrderStatus('${o.id}', this.value)" style="padding: 0.35rem 0.75rem; border-radius: 4px; border: 1px solid var(--color-border); font-size: 0.85rem; font-weight: 600;">
            <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          </select>
        </td>
        <td>
          <span class="status-badge ${o.paymentStatus === 'Paid' ? 'status-delivered' : 'status-pending'}">
            ${o.paymentStatus}
          </span>
        </td>
      </tr>
    `).join('');
  },

  renderProducts() {
    const tbody = document.getElementById('admin-products-tbody');
    if (!tbody) return;

    if (this.products.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="padding: 3rem; color: var(--color-text-muted);">No products in catalog.</td></tr>`;
      return;
    }

    tbody.innerHTML = this.products.map(p => `
      <tr>
        <td>
          <img src="${p.image}" alt="${p.name}" style="width: 45px; height: 45px; object-fit: cover; border-radius: 4px; border: 1px solid var(--color-border);">
        </td>
        <td style="font-weight: 600;">${p.name}</td>
        <td><span class="status-badge" style="background-color: var(--color-light-blue); color: var(--color-text-main);">${p.category}</span></td>
        <td><strong>₹${p.price.toLocaleString()}</strong></td>
        <td><span style="font-size: 0.85rem; font-style: italic; color: var(--color-text-muted);">${p.formula}</span></td>
        <td>
          <button class="cart-item-remove" onclick="Admin.deleteProduct('${p.id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  },

  async updateOrderStatus(id, newStatus) {
    try {
      await API.updateOrderStatus(id, newStatus);
      showToast(`Order #${id} updated to ${newStatus}`);
      await this.fetchData();
    } catch (error) {
      console.error(error);
      showToast('Error updating order status', 'error');
    }
  },

  async deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await API.deleteProduct(id);
      showToast('Product deleted successfully');
      await this.fetchData();
    } catch (error) {
      console.error(error);
      showToast('Error deleting product', 'error');
    }
  },

  async addProduct(e) {
    e.preventDefault();
    const name = document.getElementById('prod-name').value.trim();
    const category = document.getElementById('prod-category').value;
    const price = document.getElementById('prod-price').value;
    const formula = document.getElementById('prod-formula').value.trim();
    const image = document.getElementById('prod-image').value.trim();
    const ingredients = document.getElementById('prod-ingredients').value.trim();
    const benefits = document.getElementById('prod-benefits').value.trim().split('\n').filter(b => b.trim() !== '');
    const usage = document.getElementById('prod-usage').value.trim();

    if (!name || !price || !formula || !ingredients || !usage) {
      showToast('Please fill out all product details.', 'error');
      return;
    }

    const payload = {
      name,
      category,
      price: parseFloat(price),
      formula,
      image: image || 'assets/images/default.png',
      ingredients,
      benefits,
      usage,
      rating: 5.0,
      reviewsCount: 0,
      reviews: []
    };

    try {
      await API.addProduct(payload);
      showToast('New product added to catalog!');
      document.getElementById('admin-product-form').reset();
      
      // Switch back to products tab
      document.querySelector('[data-admin-tab="products"]').click();
      await this.fetchData();
    } catch (error) {
      console.error(error);
      showToast('Error adding product', 'error');
    }
  },

  setupListeners() {
    // Admin Tabs Switcher
    const tabs = document.querySelectorAll('[data-admin-tab]');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const panes = document.querySelectorAll('.admin-pane');
        panes.forEach(p => p.classList.remove('active'));

        const targetPane = document.getElementById(`admin-pane-${tab.getAttribute('data-admin-tab')}`);
        if (targetPane) targetPane.classList.add('active');
      });
    });

    // Form Submit
    const form = document.getElementById('admin-product-form');
    if (form) {
      form.addEventListener('submit', (e) => this.addProduct(e));
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('admin-orders-tbody')) {
    Admin.init();
  }
});
