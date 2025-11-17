"use client"
import { FaSearch, FaChartBar, FaBell, FaSync, FaBox, FaCreditCard, FaMobile } from "react-icons/fa";
import Image from "next/image";
import "./Home.scss";

export default function Home() {
  return (
    <div className="homeWrapper">

      {/* HERO SECTION */}
      <div className="heroSection">
        <div className="heroContent">
          <h1>Smart POS System for Modern Businesses</h1>
          <p className="subtitle">Fast Billing • Smooth Inventory • Easy Business Management</p>

          <p className="description">
            Take your business to the next level with our advanced Point of Sale software. 
            Handle billing, monitor inventory, manage expenses, and analyze daily performance —
            all from one powerful dashboard.
          </p>

          <div className="ctaButtons">
            <button className="primaryButton">Start Using Now</button>
            <button className="secondaryButton">See Full Features</button>
          </div>
        </div>

        {/* DASHBOARD IMAGE SHOWCASE */}
        <div className="dashboardShowcase">
          <div className="imageContainer">
            <Image
              width={300}
              height={400}
              src="/assets/home-section1.png"
              alt="POS Dashboard Overview"
              className="dashboardImage"
              onError={(e) => {
                e.target.style.display = 'none';
                const fallback = document.querySelector('.imageFallback');
                if (fallback) fallback.style.display = 'block';
              }}
            />

            <div className="imageFallback">
              <p>POS Dashboard Preview</p>
              <div className="fallbackContent">
                <div className="fallbackStats">
                  <div className="stat">
                    <h3>TODAY'S SALES</h3>
                    <p>₹0.00</p>
                  </div>
                  <div className="stat">
                    <h3>TOTAL PRODUCTS</h3>
                    <p>0</p>
                  </div>
                  <div className="stat">
                    <h3>TOTAL CUSTOMERS</h3>
                    <p>0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* INVENTORY MANAGEMENT SECTION */}
      <div className="inventorySection">
        <div className="inventoryContainer">

          <div className="inventoryImage">
            <Image
              width={300}
              height={400}
              src="/assets/home-section2.jpg"
              alt="Inventory Control Management"
              className="inventoryImg"
              onError={(e) => {
                e.target.style.display = 'none';
                const fallback = document.querySelector('.inventoryFallback');
                if (fallback) fallback.style.display = 'flex';
              }}
            />

            <div className="inventoryFallback">
              <div className="fallbackInventory">
                <div className="inventoryIcon"><FaBox size={48} /></div>
                <h3>Inventory Control</h3>
                <p>Track stock, automate alerts & reduce manual work.</p>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="inventoryContent">
            <h2>Handle Your Entire Inventory Effortlessly</h2>
            <p className="inventoryDescription">
              Whether you run a small store or a retail chain, our inventory tools keep everything organized. 
              You’ll always know what’s available, what’s selling fast, and what needs reordering.
            </p>

            <div className="inventoryFeatures">

              <div className="inventoryFeature">
                <div className="featureIcon"><FaSearch size={20} /></div>
                <div className="featureText">
                  <h4>Real-time Stock Updates</h4>
                  <p>Every product update reflects instantly across the system.</p>
                </div>
              </div>

              <div className="inventoryFeature">
                <div className="featureIcon"><FaChartBar size={20} /></div>
                <div className="featureText">
                  <h4>Product Insights</h4>
                  <p>Identify best-selling items and slow-moving stock easily.</p>
                </div>
              </div>

              <div className="inventoryFeature">
                <div className="featureIcon"><FaBell size={20} /></div>
                <div className="featureText">
                  <h4>Low Stock Alerts</h4>
                  <p>Get instant alerts when stock reaches minimum levels.</p>
                </div>
              </div>

              <div className="inventoryFeature">
                <div className="featureIcon"><FaSync size={20} /></div>
                <div className="featureText">
                  <h4>Bulk Updates</h4>
                  <p>Edit, upload or modify multiple items at once.</p>
                </div>
              </div>

            </div>

            <button className="inventoryButton">Discover Inventory Tools</button>
          </div>

        </div>
      </div>


      {/* KEY FEATURES */}
      <div className="featuresSection">
        <h2>Why Choose Our POS System?</h2>

        <div className="featuresGrid">

          <div className="featureCard">
            <div className="featureIcon"><FaChartBar size={32} /></div>
            <h3>Powerful Sales Dashboard</h3>
            <p>View daily sales, top products, customer stats & quick business reports at a glance.</p>
          </div>

          <div className="featureCard">
            <div className="featureIcon"><FaBox size={32} /></div>
            <h3>Smart Inventory</h3>
            <p>Track every product, maintain accurate stock, and prevent shortages.</p>
          </div>

          <div className="featureCard">
            <div className="featureIcon"><FaCreditCard size={32} /></div>
            <h3>Multiple Payment Options</h3>
            <p>Accept UPI, card, cash, wallet & more with hassle-free billing.</p>
          </div>

          <div className="featureCard">
            <div className="featureIcon"><FaMobile size={32} /></div>
            <h3>Mobile Friendly</h3>
            <p>Access your POS from mobile, tablet, or desktop — anytime, anywhere.</p>
          </div>

        </div>
      </div>

    </div>
  );
}
