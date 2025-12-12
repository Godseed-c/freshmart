class FreshmartNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    width: 100%;
                    position: sticky;
                    top: 0;
                    z-index: 50;
                    background-color: white;
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                }
                
                .navbar-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 0 1rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    height: 70px;
                }
                
                .logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #19A463;
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                }
                
                .logo-icon {
                    margin-right: 0.5rem;
                }
                
                .nav-links {
                    display: flex;
                    gap: 1.5rem;
                }
                
                .nav-link {
                    color: #4B5563;
                    font-weight: 500;
                    text-decoration: none;
                    transition: color 0.2s;
                    position: relative;
                }
                
                .nav-link:hover {
                    color: #19A463;
                }
                
                .nav-link.active {
                    color: #19A463;
                }
                
                .nav-link.active::after {
                    content: '';
                    position: absolute;
                    bottom: -6px;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    background-color: #19A463;
                }
                
                .nav-actions {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                
                .cart-icon {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #4B5563;
                }
                
                .cart-counter {
                    position: absolute;
                    top: -6px;
                    right: -6px;
                    background-color: #F7C948;
                    color: #19A463;
                    font-size: 0.75rem;
                    font-weight: 700;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .mobile-menu-button {
                    display: none;
                    background: none;
                    border: none;
                    color: #4B5563;
                    cursor: pointer;
                }
                
                @media (max-width: 768px) {
                    .nav-links, .nav-actions {
                        display: none;
                    }
                    
                    .mobile-menu-button {
                        display: block;
                    }
                }
            </style>
            
            <div class="navbar-container">
                <a href="index.html" class="logo">
                    <i data-feather="shopping-bag" class="logo-icon"></i>
                    FreshMart
                </a>
                
                <div class="nav-links">
                    <a href="index.html" class="nav-link active">Home</a>
                    <a href="about.html" class="nav-link">About</a>
                    <a href="shop.html" class="nav-link">Shop</a>
                    <a href="services.html" class="nav-link">Services</a>
                    <a href="contact.html" class="nav-link">Contact</a>
                </div>
                
                <div class="nav-actions">
                    <a href="cart.html" class="cart-icon">
                        <i data-feather="shopping-cart"></i>
                        <span class="cart-counter hidden">0</span>
                    </a>
                    <button class="mobile-menu-button">
                        <i data-feather="menu"></i>
                    </button>
                </div>
            </div>
        `;
    }
}

customElements.define('freshmart-navbar', FreshmartNavbar);