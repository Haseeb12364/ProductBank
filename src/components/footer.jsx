import React from "react";


export default function Footer() {
  return (
    <>
     
      <footer className="footer">
        <div className="footer-container">

          {/* Logo & About */}
          <div className="footer-section">
            {/* <h2 className="logo">🛒 ProductsBank</h2> */}
                        <img src="/footer.png" className="h-14  mb-4" alt="" />

            <p>
              Your one-stop online shopping destination.
              Best deals, fast delivery, and top-notch service.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/shop">Shop</a></li>
              <li><a href="/deals">Deals</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="footer-section">
            <h3>Customer Support</h3>
            <ul>
              <li><a href="/faq">FAQs</a></li>
              <li><a href="/returns">Returns</a></li>
              <li><a href="/shipping">Shipping Info</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-section">
            <h3>Stay Updated</h3>
            <form className="newsletter">
              <input type="email" placeholder="Enter your email" />
              <button className="bg-blue-400" type="submit">  Subscribe</button>
            </form>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ProductBank. All rights reserved.</p>
        </div>
      </footer>

    </>
  );
}
