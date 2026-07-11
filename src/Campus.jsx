import './Campus.css'

function Campus () {
    return(
        <section className="campus-tour">
  <div className="campus-container">

    {/* Left Side */}
    <div className="campus-video">
      <iframe
        src="https://www.youtube.com/embed/HgC6bjMbqpw"
        title="Campus Tour"
        allowFullScreen
      ></iframe>
    </div>

    {/* Right Side */}
    <div className="campus-text">
      <h1>Take a Tour</h1>

      <p>
        Our campus is a living centre for innovation and creativity for
        sustainability. We love showing students our campus and allowing
        them to see, hear and feel the excitement that comes with learning
        at SQI College of ICT.
      </p>

      <p>
        The modern approach to learning at SQI makes us one of the best
        places to learn technology in Nigeria.
      </p>

      <a href="#">Apply Now</a>

    </div>

  </div>
</section>
    )
}
export default Campus