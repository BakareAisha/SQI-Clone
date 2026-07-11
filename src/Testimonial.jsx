import "./Testimonial.css";
import sqilogo from "./assets/SQI Logo.png";

function Testimonial() {
  return (
    <section className="testimonials">

      <div className="testimonial-heading">
        <h1>Testimonials</h1>
        <p>
          Read what our current students and alumni have to say about their
          SQI experience.
        </p>
      </div>

      <div className="testimonial-container">

        {/* Google Rating */}

        <div className="google-review">

          <img src={sqilogo} alt="SQI Logo" className="review-logo" />

          <h3>SQI College of ICT IBADAN</h3>

          <h2>
            4.9 <span>★★★★★</span>
          </h2>

          <p>Based on 84 reviews</p>

          <p className="powered">
            powered by <span className="google-text">Google</span>
          </p>

          <button>review us on Google</button>

        </div>

        {/* Review Card 1 */}

        <div className="review-card">

          <div className="review-top">

            <div className="profile">
              <img src={sqilogo} alt="profile" className="profile-img" />

              <div>
                <h4>Omolola Omolabake</h4>
                <p>5 years ago</p>
              </div>

            </div>

            <h3 className="google-icon">G</h3>

          </div>

          <div className="stars">
            ★★★★★
          </div>

          <p>
            Coming to SQI has made me believe that life has more to offer.
            Talking about being experienced in ICT rapidly, SQI deserves
            uncountable recommendations.
          </p>

        </div>

        {/* Review Card 2 */}

        <div className="review-card">

          <div className="review-top">

            <div className="profile">

              <div className="avatar">
                C
              </div>

              <div>
                <h4>Cherish Ordia</h4>
                <p>5 years ago</p>
              </div>

            </div>

            <h3 className="google-icon">G</h3>

          </div>

          <div className="stars">
            ★★★★★
          </div>

          <p>
            It is a great place to learn. It is a conducive environment
            filled with loving and patient teachers, a wonderful manager
            and supportive students.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Testimonial;