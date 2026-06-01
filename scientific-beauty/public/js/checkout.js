// Checkout & Payment simulation logic using mock API layer

const Checkout = {
  selectedPayment: 'Razorpay', // Default method
  discountPercent: 0,
  couponApplied: '',
  shippingCost: 99,
  freeShippingThreshold: 1500,

  init() {
    this.renderSummary();
    this.setupListeners();
  },

  renderSummary() {
    const itemsList = document.getElementById('checkout-items-list');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const shippingEl = document.getElementById('checkout-shipping');
    const discountRow = document.getElementById('checkout-discount-row');
    const discountEl = document.getElementById('checkout-discount');
    const totalEl = document.getElementById('checkout-total');

    if (!itemsList) return;

    if (Cart.items.length === 0) {
      document.querySelector('.checkout-layout').innerHTML = `
        <div class="flex-center" style="grid-column: 1 / -1; flex-direction: column; padding: 6rem 0; text-align: center;">
          <svg style="font-size: 4rem; color: var(--color-gold); margin-bottom: 1.5rem;" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <h2 style="font-family: var(--font-serif); font-size: 2.2rem; margin-bottom: 1rem;">Your Cart is Empty</h2>
          <p style="color: var(--color-text-muted); margin-bottom: 2rem;">Please add beauty products to your cart before proceeding to checkout.</p>
          <a href="catalog.html" class="btn btn-primary">Go to Catalog</a>
        </div>
      `;
      return;
    }

    // Render products list in summary
    itemsList.innerHTML = Cart.items.map(item => `
      <div class="summary-item-row" style="margin-bottom: 1rem; border-bottom: 1px dashed var(--color-border); padding-bottom: 0.75rem;">
        <span style="font-weight: 500;">${item.name} <span style="color: var(--color-text-muted);">x${item.quantity}</span></span>
        <span style="font-weight: 600;">₹${(item.price * item.quantity).toLocaleString()}</span>
      </div>
    `).join('');

    const subtotal = Cart.getTotal();
    subtotalEl.textContent = `₹${subtotal.toLocaleString()}`;

    // Shipping logic
    const shipping = subtotal >= this.freeShippingThreshold ? 0 : this.shippingCost;
    shippingEl.textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;

    // Discount calculations
    const discount = Math.round(subtotal * (this.discountPercent / 100));
    if (discount > 0) {
      discountEl.textContent = `-₹${discount.toLocaleString()}`;
      discountRow.style.display = 'flex';
    } else {
      discountRow.style.display = 'none';
    }

    const total = subtotal - discount + shipping;
    totalEl.textContent = `₹${total.toLocaleString()}`;
  },

  setupListeners() {
    // Payment Options Selectors
    const cards = document.querySelectorAll('.payment-option-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedPayment = card.getAttribute('data-method');
      });
    });

    // Coupon Apply
    const applyBtn = document.getElementById('coupon-apply-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        this.applyCoupon();
      });
    }

    // Main checkout form submission
    const checkoutForm = document.getElementById('checkout-billing-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.processOrder();
      });
    }
  },

  applyCoupon() {
    const input = document.getElementById('coupon-input');
    const msg = document.getElementById('coupon-message');
    if (!input) return;

    const code = input.value.trim().toUpperCase();

    if (code === 'SCIENCE10') {
      this.discountPercent = 10;
      this.couponApplied = 'SCIENCE10';
      msg.textContent = '10% Scientific discount applied successfully!';
      msg.style.color = 'var(--color-success)';
      this.renderSummary();
    } else if (code === 'GLOW20') {
      this.discountPercent = 20;
      this.couponApplied = 'GLOW20';
      msg.textContent = '20% Luxury Glow discount applied successfully!';
      msg.style.color = 'var(--color-success)';
      this.renderSummary();
    } else if (code === '') {
      msg.textContent = '';
    } else {
      msg.textContent = 'Invalid promo code. Try SCIENCE10 or GLOW20.';
      msg.style.color = 'var(--color-error)';
      this.discountPercent = 0;
      this.couponApplied = '';
      this.renderSummary();
    }
  },

  async processOrder() {
    const name = document.getElementById('bill-name').value.trim();
    const email = document.getElementById('bill-email').value.trim();
    const phone = document.getElementById('bill-phone').value.trim();
    const address = document.getElementById('bill-address').value.trim();
    const city = document.getElementById('bill-city').value.trim();
    const state = document.getElementById('bill-state').value.trim();
    const zip = document.getElementById('bill-zip').value.trim();

    if (!name || !email || !phone || !address || !city || !state || !zip) {
      showToast('Please fill out all billing & shipping details.', 'error');
      return;
    }

    // Show simulated payment processing overlay
    const overlay = document.getElementById('payment-overlay');
    const overlayText = document.getElementById('payment-overlay-text');
    if (overlay) overlay.style.display = 'flex';

    try {
      // Step 1: Simulated Secure Payment Verification
      if (overlayText) overlayText.textContent = `Connecting secure payment node (${this.selectedPayment})...`;
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (overlayText) overlayText.textContent = 'Verifying bank 3D-secure authentication...';
      await new Promise(resolve => setTimeout(resolve, 1200));

      if (overlayText) overlayText.textContent = 'Creating purchase ledger block...';
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Calculate totals
      const subtotal = Cart.getTotal();
      const shipping = subtotal >= this.freeShippingThreshold ? 0 : this.shippingCost;
      const discount = Math.round(subtotal * (this.discountPercent / 100));
      const grandTotal = subtotal - discount + shipping;

      // Submit order details to mock database layer
      const orderPayload = {
        customer: {
          name,
          email,
          phone,
          address: `${address}, ${city}, ${state} - ${zip}`
        },
        items: Cart.items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        total: grandTotal,
        paymentMethod: this.selectedPayment,
        coupon: this.couponApplied
      };

      const order = await API.createOrder(orderPayload);

      if (overlayText) overlayText.textContent = 'Invoice generated successfully!';
      await new Promise(resolve => setTimeout(resolve, 800));

      // Hide overlay
      if (overlay) overlay.style.display = 'none';

      // Clear cart
      Cart.clear();

      // Render Invoice view
      this.renderInvoice(order, orderPayload.customer.address);

    } catch (err) {
      console.error('Order process error:', err);
      if (overlay) overlay.style.display = 'none';
      showToast('Transaction declined or connection failed.', 'error');
    }
  },

  renderInvoice(order, fullAddress) {
    const mainSection = document.getElementById('checkout-main-section');
    if (!mainSection) return;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Format invoice HTML
    mainSection.innerHTML = `
      <div class="invoice-card">
        <div class="invoice-header">
          <div>
            <span class="logo-sub">Clinical Skincare & Science</span>
            <h1 style="font-family: var(--font-serif); font-size: 2.2rem; font-weight: 600; margin-bottom: 0.5rem;">AuraGlow Lab</h1>
            <p style="color: var(--color-text-muted); font-size: 0.9rem;">Scientific Beauty Products Private Limited<br>customercare@auraglowlab.com</p>
          </div>
          <div class="invoice-meta" style="text-align: right;">
            <h4>INVOICE</h4>
            <p style="font-weight: 600; font-size: 1rem; color: var(--color-text-main); margin-bottom: 0.25rem;">ID: ${order.id}</p>
            <p style="font-size: 0.9rem; color: var(--color-text-muted);">Date: ${order.date}<br>Time: ${order.time}</p>
          </div>
        </div>

        <div class="invoice-details-grid">
          <div class="invoice-details-box">
            <h5>Billed To:</h5>
            <p style="font-weight: 600; color: var(--color-text-main); margin-bottom: 0.25rem;">${order.customer.name}</p>
            <p>${order.customer.email}<br>Tel: ${order.customer.phone}</p>
          </div>
          <div class="invoice-details-box">
            <h5>Ship To:</h5>
            <p>${fullAddress}</p>
            <p style="margin-top: 0.5rem;"><strong>Method:</strong> ${order.paymentMethod} (${order.paymentStatus})</p>
          </div>
        </div>

        <table class="invoice-table">
          <thead>
            <tr>
              <th>Item & Scientific Formula</th>
              <th style="text-align: center;">Price</th>
              <th style="text-align: center;">Quantity</th>
              <th style="text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(item => `
              <tr>
                <td><strong>${item.name}</strong></td>
                <td style="text-align: center;">₹${item.price.toLocaleString()}</td>
                <td style="text-align: center;">${item.quantity}</td>
                <td style="text-align: right;">₹${(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 0.75rem; border-top: 1px solid var(--color-border); padding-top: 1.5rem;">
          <div style="display: flex; gap: 4rem; font-size: 0.95rem; color: var(--color-text-muted);">
            <span>Coupon Discount (${order.coupon || 'None'}):</span>
            <span style="font-weight: 500;">${order.coupon ? '-' : ''}₹${(order.items.reduce((s, i) => s + i.price * i.quantity, 0) - order.total + (order.total < 1500 ? 99 : 0)).toLocaleString()}</span>
          </div>
          <div style="display: flex; gap: 4rem; font-size: 0.95rem; color: var(--color-text-muted);">
            <span>Shipping Handling:</span>
            <span style="font-weight: 500;">${order.total >= 1500 ? 'FREE' : '₹99'}</span>
          </div>
          <div class="invoice-grand-total">
            <span>Grand Total:</span>
            <span style="color: var(--color-gold);">₹${order.total.toLocaleString()}</span>
          </div>
        </div>

        <div style="margin-top: 4rem; text-align: center; border-top: 1px solid var(--color-border); padding-top: 2rem;">
          <p style="font-family: var(--font-serif); font-style: italic; color: var(--color-text-muted); margin-bottom: 1.5rem;">Thank you for trusting AuraGlow's scientific approach to luxury skincare.</p>
          <div style="display: flex; justify-content: center; gap: 1.5rem;">
            <button class="btn btn-primary" onclick="window.print()">Print Invoice</button>
            <a href="index.html" class="btn btn-secondary">Back to Homepage</a>
          </div>
        </div>
      </div>
    `;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('checkout-items-list')) {
    Checkout.init();
  }
});
