// Global state and shared functions for Scientific Beauty Products E-Commerce

const Cart = {
  items: [],

  init() {
    try {
      const stored = localStorage.getItem('scientific_beauty_cart');
      this.items = stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error loading cart:', e);
      this.items = [];
    }
    this.updateUI();
    this.setupListeners();
  },

  save() {
    localStorage.setItem('scientific_beauty_cart', JSON.stringify(this.items));
    this.updateUI();
  },

  add(product, quantity = 1) {
    const existing = this.items.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        formula: product.formula,
        quantity: quantity
      });
    }
    this.save();
    this.openDrawer();
    showToast(`Added ${product.name} to cart!`);
  },

  remove(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    showToast('Item removed from cart.', 'error');
  },

  updateQuantity(productId, quantity) {
    const item = this.items.find(i => i.id === productId);
    if (item) {
      item.quantity = Math.max(1, parseInt(quantity));
      this.save();
    }
  },

  clear() {
    this.items = [];
    this.save();
  },

  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  updateUI() {
    // Update navbar cart counts
    const counts = document.querySelectorAll('.cart-count');
    counts.forEach(el => {
      el.textContent = this.getCount();
      el.style.display = this.getCount() > 0 ? 'flex' : 'none';
    });

    // Update Drawer Elements
    const drawerItems = document.querySelector('.cart-drawer-items');
    const drawerTotal = document.querySelector('.cart-summary-total');
    
    if (drawerItems) {
      if (this.items.length === 0) {
        drawerItems.innerHTML = `
          <div class="flex-center" style="flex-direction: column; height: 80%; color: var(--color-text-muted);">
            <svg style="font-size: 3rem; margin-bottom: 1rem;" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <p>Your cart is empty.</p>
            <a href="/catalog.html" class="btn btn-outline-gold" style="margin-top: 1.5rem;">Explore Catalog</a>
          </div>
        `;
      } else {
        drawerItems.innerHTML = this.items.map(item => `
          <div class="cart-item">
            <div class="cart-item-img">
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
              <div class="cart-item-qty">
                Qty: 
                <input type="number" value="${item.quantity}" min="1" style="width: 50px; padding: 0.2rem; text-align: center; border: 1px solid var(--color-border);" onchange="Cart.updateQuantity('${item.id}', this.value)">
              </div>
            </div>
            <button class="cart-item-remove" onclick="Cart.remove('${item.id}')">Remove</button>
          </div>
        `).join('');
      }
    }

    if (drawerTotal) {
      drawerTotal.textContent = `₹${this.getTotal().toLocaleString()}`;
    }
  },

  setupListeners() {
    const toggleBtn = document.getElementById('cart-toggle-btn');
    const closeBtn = document.getElementById('cart-drawer-close-btn');
    const drawer = document.getElementById('cart-drawer');

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openDrawer();
      });
    }

    if (closeBtn && drawer) {
      closeBtn.addEventListener('click', () => {
        this.closeDrawer();
      });
    }

    // Close on click outside drawer
    document.addEventListener('click', (e) => {
      if (drawer && drawer.classList.contains('open') && !drawer.contains(e.target) && !e.target.closest('#cart-toggle-btn') && !e.target.closest('.product-btn-add') && !e.target.closest('.btn-gold')) {
        this.closeDrawer();
      }
    });
  },

  openDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.add('open');
  },

  closeDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.remove('open');
  }
};

// Global Alert/Toast Notification System
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.position = 'fixed';
    container.style.bottom = '2rem';
    container.style.right = '2rem';
    container.style.zIndex = '9999';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '1rem';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `custom-alert custom-alert-${type}`;
  toast.innerHTML = `
    <span>${message}</span>
  `;
  container.appendChild(toast);

  // Trigger CSS Animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 4000);
}

// Navigation scroll styling
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (header) {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 8px 30px rgba(0,0,0,0.05)';
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
      header.querySelector('.nav-container').style.height = '4rem';
    } else {
      header.style.boxShadow = 'none';
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
      header.querySelector('.nav-container').style.height = '5rem';
    }
  }
});

// Setup cart on DOM load
document.addEventListener('DOMContentLoaded', () => {
  Cart.init();
});
