class FreshmartFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background-color: #19A463;
                    color: white;
                    padding: 3rem 1rem;
                }
                
                .footer-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                }
                
                .footer-logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    margin-bottom: 1rem;
                    display: flex;
                    align-items: center;
                }
                
                .footer-logo-icon {
                    margin-right: 0.5rem;
                }
                
                .footer-about p {
                    margin-bottom: 1rem;
                    opacity: 0.9;
                }
                
                .footer-heading {
                    font-size: 1.125rem;
                    font-weight: 600;
                    margin-bottom: 1.5rem;
                    position: relative;
                    padding-bottom: 0.5rem;
                }
                
                .footer-heading::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 40px;
                    height: 2px;
                    background-color: #F7C948;
                }
                
                .footer-links {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                
                .footer-link {
                    margin-bottom: 0.75rem;
                }
                
                .footer-link a {
                    color: white;
                    opacity: 0.9;
                    text-decoration: none;
                    transition: opacity 0.2s;
                }
                
                .footer-link a:hover {
                    opacity: 1;
                    text-decoration: underline;
                }
                
                .footer-contact-item {
                    display: flex;
                    align-items: center;
                    margin-bottom: 1rem;
                }
                
                .footer-contact-icon {
                    margin-right: 0.75rem;
                    color: #F7C948;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1.5rem;
                }
                
                .social-link {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background-color: rgba(255, 255, 255, 0.1);
                    color: white;
                    transition: all 0.2s;
                }
                
                .social-link:hover {
                    background-color: #F7C948;
                    color: #19A463;
                    transform: translateY(-2px);
                }
                
                .footer-bottom {
                    max-width: 1280px;
                    margin: 3rem auto 0;
                    padding-top: 2rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
                
                .footer-copyright {
                    opacity: 0.8;
                    margin-bottom: 1rem;
                }
                
                .footer-payment-methods {
                    display: flex;
                    gap: 1rem;
                }
                
                .payment-method {
                    width: 40px;
                    height: 25px;
                    background-color: white;
                    border-radius: 4px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                @media (max-width: 768px) {
                    .footer-container {
                        grid-template-columns: 1fr;
                    }
                    
                    .footer-section {
                        margin-bottom: 2rem;
                    }
                }
            </style>
            
            <div class="footer-container">
                <div class="footer-section footer-about">
                    <div class="footer-logo">
                        <i data-feather="shopping-bag" class="footer-logo-icon"></i>
                        FreshMart
                    </div>
                    <p>Your Everyday Freshness. We provide the highest quality groceries with a commitment to freshness and customer satisfaction.</p>
                    <div class="social-links">
                        <a href="#" class="social-link">
                            <i data-feather="facebook"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="twitter"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="instagram"></i>
                        </a>
                        <a href="#" class="social-link">
                            <i data-feather="youtube"></i>
                        </a>
                    </div>
                </div>
                
                <div class="footer-section">
                    <h3 class="footer-heading">Quick Links</h3>
                    <ul class="footer-links">
                        <li class="footer-link"><a href="index.html">Home</a></li>
                        <li class="footer-link"><a href="about.html">About Us</a></li>
                        <li class="footer-link"><a href="shop.html">Shop</a></li>
                        <li class="footer-link"><a href="services.html">Services</a></li>
                        <li class="footer-link"><a href="contact.html">Contact</a></li>
                        <li class="footer-link"><a href="deals.html">Weekly Deals</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3 class="footer-heading">Categories</h3>
                    <ul class="footer-links">
                        <li class="footer-link"><a href="shop.html?category=fruits">Fruits</a></li>
                        <li class="footer-link"><a href="shop.html?category=vegetables">Vegetables</a></li>
                        <li class="footer-link"><a href="shop.html?category=dairy">Dairy Products</a></li>
                        <li class="footer-link"><a href="shop.html?category=meat">Meat & Poultry</a></li>
                        <li class="footer-link"><a href="shop.html?category=bakery">Bakery</a></li>
                        <li class="footer-link"><a href="shop.html?category=beverages">Beverages</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3 class="footer-heading">Contact Us</h3>
                    <div class="footer-contact-item">
                        <i data-feather="map-pin" class="footer-contact-icon"></i>
                        <span>123 flyover orji owerri</span>
                    </div>
                    <div class="footer-contact-item">
                        <i data-feather="phone" class="footer-contact-icon"></i>
                        <span>(234) 810-755-8799</span>
                    </div>
                    <div class="footer-contact-item">
                        <i data-feather="mail" class="footer-contact-icon"></i>
                        <span>info@freshmart.com</span>
                    </div>
                    <div class="footer-contact-item">
                        <i data-feather="clock" class="footer-contact-icon"></i>
                        <span>Mon-Sun: 7:00 AM - 10:00 PM</span>
                    </div>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p class="footer-copyright">© 2023 FreshMart Superstore. All rights reserved.</p>
                <div class="footer-payment-methods">
                    <div class="payment-method">
                        <i data-feather="credit-card"></i>
                    </div>
                    <div class="payment-method">
                        <i data-feather="dollar-sign"></i>
                    </div>
                    <div class="payment-method">
                        <i data-feather="paypal"></i>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define('freshmart-footer', FreshmartFooter);