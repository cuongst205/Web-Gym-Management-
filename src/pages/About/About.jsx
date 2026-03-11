import './About.css'

const About = () => {
  return (
    <div className="about-page">

      {/* Breadcrumb */}
      <div className="container breadcrumb">
        <span>Trang chủ</span> / <span className="active">About</span>
      </div>

      {/* Our Story */}
      <section className="about-story container">
        <div className="story-text">
          <h2>Our Story</h2>
          <p>
            Được thành lập vào năm 2015, <strong>GYM SHOP</strong> ra đời với sứ mệnh mang đến những thiết bị tập luyện chất lượng cao với mức giá phải chăng nhất cho người Việt Nam.
          </p>
          <p>
            Chúng tôi tin rằng mọi người đều xứng đáng có được cuộc sống khỏe mạnh. Từ những chiếc tạ tay đơn giản đến các bộ máy tập gym chuyên nghiệp — GYM SHOP là người bạn đồng hành đáng tin cậy trên hành trình rèn luyện của bạn.
          </p>
        </div>
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=700&h=500"
            alt="GYM SHOP Story"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="container stats-grid">
          <div className="stat-card">
            <h3>10.5k</h3>
            <p>Sellers active our site</p>
          </div>
          <div className="stat-card highlight">
            <h3>33k</h3>
            <p>Monthly Product Sale</p>
          </div>
          <div className="stat-card">
            <h3>45.5k</h3>
            <p>Customer active in our site</p>
          </div>
          <div className="stat-card">
            <h3>25k</h3>
            <p>Annual gross sale in our site</p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team container">
        <div className="section-title">
          <h2>Our Team</h2>
        </div>
        <h3 className="team-heading">Meet The Team</h3>
        <div className="team-grid">
          {[
            { name: 'Tom Cruise', role: 'Founder & Chairman', img: 'https://randomuser.me/api/portraits/men/1.jpg' },
            { name: 'Emma Watson', role: 'Managing Director', img: 'https://randomuser.me/api/portraits/women/2.jpg' },
            { name: 'Will Smith', role: 'Product Designer', img: 'https://randomuser.me/api/portraits/men/3.jpg' },
          ].map((member) => (
            <div className="team-card" key={member.name}>
              <div className="team-img">
                <img src={member.img} alt={member.name} />
              </div>
              <h4>{member.name}</h4>
              <p>{member.role}</p>
              <div className="social-icons">
                <span>𝕏</span>
                <span>in</span>
                <span>▶</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-features container">
        <div className="features-grid">
          {[
            { icon: '🚚', title: 'FREE AND FAST DELIVERY', desc: 'Free delivery for all orders over 140.000đ' },
            { icon: '🎧', title: '24/7 CUSTOMER SERVICE', desc: 'Friendly 24/7 customer support' },
            { icon: '✅', title: 'MONEY BACK GUARANTEE', desc: 'We return money within 30 days' },
          ].map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default About
