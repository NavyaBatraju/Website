// Product Catalog logic using mock API layer

const Catalog = {
  products: [],
  activeCategory: 'All',
  searchQuery: '',
  sortBy: 'featured',
  selectedProduct: null,

  async init() {
    this.setupListeners();
    await this.fetchProducts();
  },

  async fetchProducts() {
    try {
      // Use the local API database layer instead of fetch
      this.products = await API.getProducts(this.activeCategory, this.searchQuery);
      
      this.sortProducts();
      this.render();
    } catch (error) {
      console.error('Error fetching catalog products:', error);
      showToast('Error loading products. Please try again.', 'error');
    }
  },

  sortProducts() {
    if (this.sortBy === 'price-low') {
      this.products.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'price-high') {
      this.products.sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'rating') {
      this.products.sort((a, b) => b.rating - a.rating);
    }
  },

  render() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    if (this.products.length === 0) {
      grid.innerHTML = `
        <div class="flex-center" style="grid-column: 1 / -1; flex-direction: column; padding: 4rem 0; color: var(--color-text-muted);">
          <svg style="font-size: 3.5rem; margin-bottom: 1rem; color: var(--color-gold);" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <h3>No Products Found</h3>
          <p>Try adjusting your search or category filters.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = this.products.map(p => `
      <div class="product-card" onclick="Catalog.openDetail('${p.id}', event)">
        <span class="product-badge">${p.rating} ★</span>
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <div class="product-info">
          <span class="product-cat">${p.category}</span>
          <h4 class="product-name">${p.name}</h4>
          <span class="product-formula">${p.formula}</span>
          <div class="product-meta">
            <span class="product-price">₹${p.price.toLocaleString()}</span>
            <button class="product-btn-add" onclick="Catalog.handleQuickAdd('${p.id}', event)">Add To Cart</button>
          </div>
        </div>
      </div>
    `).join('');
  },

  handleQuickAdd(id, event) {
    if (event) event.stopPropagation(); // Avoid triggering openDetail
    const product = this.products.find(p => p.id === id);
    if (product) {
      Cart.add(product, 1);
    }
  },

  async openDetail(id, event) {
    try {
      // Use local API layer to fetch details
      this.selectedProduct = await API.getProductById(id);
      
      const modal = document.getElementById('product-modal');
      const detailsContainer = document.getElementById('modal-details-container');
      
      if (!modal || !detailsContainer) return;

      detailsContainer.innerHTML = `
        <div class="product-detail-grid">
          <div class="detail-img-wrap">
            <img src="${this.selectedProduct.image}" alt="${this.selectedProduct.name}">
          </div>
          <div class="detail-info">
            <span class="detail-cat">${this.selectedProduct.category}</span>
            <h2 class="detail-name">${this.selectedProduct.name}</h2>
            <div class="detail-formula">${this.selectedProduct.formula}</div>
            <div class="detail-price">₹${this.selectedProduct.price.toLocaleString()}</div>
            
            <div class="detail-desc">${this.selectedProduct.description}</div>

            <div class="detail-tab-container">
              <ul class="detail-tabs">
                <li class="detail-tab active" onclick="Catalog.switchTab('desc', this)">Ingredients</li>
                <li class="detail-tab" onclick="Catalog.switchTab('usage', this)">Usage Instructions</li>
                <li class="detail-tab" onclick="Catalog.switchTab('benefits', this)">Proven Benefits</li>
              </ul>
            </div>

            <!-- Tab content -->
            <div id="tab-desc" class="detail-tab-pane active">
              <h5 style="margin-bottom: 0.5rem; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em;">Clinical Formula ingredients:</h5>
              <p>${this.selectedProduct.ingredients}</p>
            </div>
            
            <div id="tab-usage" class="detail-tab-pane">
              <h5 style="margin-bottom: 0.5rem; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em;">Directions for use:</h5>
              <p>${this.selectedProduct.usage}</p>
            </div>

            <div id="tab-benefits" class="detail-tab-pane">
              <ul style="padding-left: 1.25rem;">
                ${this.selectedProduct.benefits.map(b => `<li style="margin-bottom: 0.4rem;">${b}</li>`).join('')}
              </ul>
            </div>

            <div class="detail-actions">
              <div class="qty-selector">
                <button class="qty-btn" onclick="Catalog.adjustQty(-1)">−</button>
                <input type="text" id="detail-qty-input" class="qty-val" value="1" readonly>
                <button class="qty-btn" onclick="Catalog.adjustQty(1)">+</button>
              </div>
              <button class="btn btn-gold" onclick="Catalog.handleAddFromDetail()" style="flex-grow: 1;">Add to Shopping Bag</button>
            </div>
          </div>
        </div>
      `;

      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // Lock background scroll
    } catch (error) {
      console.error('Error opening product detail:', error);
      showToast('Error loading product details.', 'error');
    }
  },

  closeDetail() {
    const modal = document.getElementById('product-modal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto'; // Restore background scroll
    }
    this.selectedProduct = null;
  },

  switchTab(tabId, el) {
    const tabs = document.querySelectorAll('.detail-tab');
    const panes = document.querySelectorAll('.detail-tab-pane');

    tabs.forEach(t => t.classList.remove('active'));
    panes.forEach(p => p.classList.remove('active'));

    el.classList.add('active');
    const targetPane = document.getElementById(`tab-${tabId}`);
    if (targetPane) targetPane.classList.add('active');
  },

  adjustQty(change) {
    const input = document.getElementById('detail-qty-input');
    if (input) {
      let val = parseInt(input.value) + change;
      input.value = Math.max(1, val);
    }
  },

  handleAddFromDetail() {
    const input = document.getElementById('detail-qty-input');
    const qty = input ? parseInt(input.value) : 1;
    if (this.selectedProduct) {
      Cart.add(this.selectedProduct, qty);
      this.closeDetail();
    }
  },

  setupListeners() {
    // Search Handler
    const searchInput = document.getElementById('catalog-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.fetchProducts();
      });
    }

    // Sort Handler
    const sortSelect = document.getElementById('catalog-sort');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.sortBy = e.target.value;
        this.sortProducts();
        this.render();
      });
    }

    // Close Modal Event listeners
    const modal = document.getElementById('product-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.modal-close')) {
          this.closeDetail();
        }
      });
    }

    // Category click handler (links in sidebar or home tags)
    const catLinks = document.querySelectorAll('[data-category]');
    catLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        catLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        this.activeCategory = link.getAttribute('data-category');
        this.fetchProducts();
      });
    });
  }
};

// Initialize if catalog grid is present
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('catalog-grid') || document.querySelector('[data-category]')) {
    Catalog.init();
  }
});
