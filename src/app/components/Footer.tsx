import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Paramount Textiles</h4>
            <p className="mb-4">
              The World&apos;s No. 1 Fabric Manufacturer, delivering exceptional 
              quality textiles with sustainable practices and global expertise.
            </p>
            <div className="contact-info">
              <p>📧 info@paramounttextiles.com</p>
              <p>📞 +1-234-567-8900</p>
              <p>📍 Global Headquarters</p>
            </div>
          </div>
          
          <div className="footer-section">
            <h5>Quick Links</h5>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/products">Our Products</Link></li>
              <li><Link href="/sustainability">Sustainability</Link></li>
              <li><Link href="/innovation">Innovation</Link></li>
              <li><Link href="/careers">Careers</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h5>Products</h5>
            <ul>
              <li><Link href="/products/cotton">Cotton Fabrics</Link></li>
              <li><Link href="/products/linen">Linen Collection</Link></li>
              <li><Link href="/products/technical">Technical Textiles</Link></li>
              <li><Link href="/products/sustainable">Eco-Fabrics</Link></li>
              <li><Link href="/products/custom">Custom Solutions</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h5>Connect With Us</h5>
            <ul>
              <li><Link href="/contact">Contact Sales</Link></li>
              <li><Link href="/support">Customer Support</Link></li>
              <li><Link href="/news">News & Updates</Link></li>
              <li><Link href="/blog">Industry Blog</Link></li>
              <li><Link href="/partners">Partnerships</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Paramount Textiles. All rights reserved. | Premium Fabric Manufacturing</p>
        </div>
      </div>
    </footer>
  );
}