import { MapPin, Phone, Mail } from 'lucide-react'
import './Contact.css'

const Contact = () => {
  return (
    <div className="contact-page container">

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>Trang chủ</span> / <span className="active">Contact</span>
      </div>

      <div className="contact-layout">

        {/* Left — Info Panel */}
        <div className="contact-info">
          <div className="info-block">
            <div className="info-icon"><Phone size={22} /></div>
            <div>
              <h4>Call To Us</h4>
              <p>We are available 24/7, 7 days a week.</p>
              <p><strong>Phone: +88015-88888-9999</strong></p>
            </div>
          </div>

          <hr />

          <div className="info-block">
            <div className="info-icon"><Mail size={22} /></div>
            <div>
              <h4>Write To Us</h4>
              <p>Fill out our form and we will contact you within 24 hours.</p>
              <p><strong>Emails: customer@gymshop.com</strong></p>
              <p><strong>Emails: support@gymshop.com</strong></p>
            </div>
          </div>

          <hr />

          <div className="info-block">
            <div className="info-icon"><MapPin size={22} /></div>
            <div>
              <h4>Our Address</h4>
              <p>123 Nguyễn Văn Linh, Q.7, TP.HCM, Việt Nam</p>
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div className="contact-form-container">
          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your Name *" required />
              <input type="email" placeholder="Your Email *" required />
              <input type="tel" placeholder="Your Phone *" required />
            </div>
            <textarea placeholder="Your Message" rows={8}></textarea>
            <div className="form-footer">
              <button type="submit" className="btn btn-primary send-btn">Send Message</button>
            </div>
          </form>
        </div>

      </div>
    </div>
  )
}

export default Contact
