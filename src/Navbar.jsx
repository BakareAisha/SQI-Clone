import sqilogo from './assets/SQI Logo.png'
import './Navbar.css'


function Navbar() {
  return (
    <nav className="navbar sticky-top custom-navbar">
     <div className="header-container">
        <a className="navbar-brand" href="#">
          <img src={sqilogo} alt="Bootstrap" width="100" height="80" />
        </a>
        {/* <a className="navbar-toggler" role="a" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </a> */}
        {/* <div className="collapse navbar-collapse" id="navbarNav"> */}
        <ul className="navbar-nav d-flex flex-row gap-4">
          <li className="nav-item dropdown">
           <a className="nav-link dropdown-toggle" href="#" >About</a>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Our Story</a></li>
              <li><a className="dropdown-item" href="#">Our Team</a></li>
              <li><a className="dropdown-item" href="#">Campus Info</a></li>
            </ul>
          </li>
          <li className="nav-item dropdown">
           <a className="nav-link dropdown-toggle" href="#" >Programmes</a>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Pre-National Diploma</a></li>
              <li><a className="dropdown-item" href="#">National Diploma</a></li>
              <li><a className="dropdown-item" href="#">Professional Diploma Program</a></li>
              <li><a className="dropdown-item" href="#">Executive Professional Certificate Program</a></li>
              <li><a className="dropdown-item" href="#">Bachelor's Degree|Lautech PT</a></li>
              <li><a className="dropdown-item" href="#">Post UTME</a></li>
            </ul>
          </li>
          <li className="nav-item dropdown">
           <a className="nav-link dropdown-toggle" href="#" >Admissions</a>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Apply for a Programme</a></li>
              <li><a className="dropdown-item" href="#">Mode of Study</a></li>
              <li><a className="dropdown-item" href="#">Tuition</a></li>
              <li><a className="dropdown-item" href="#">Student Handbook</a></li>
              <li><a className="dropdown-item" href="#">Frequently Asked Questions</a></li>
            </ul>
          </li>

          <li className="nav-item dropdown">
            <a className="nav-link dropdown-toggle" href="#" >E-portal</a>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Student</a></li>
              <li><a className="dropdown-item" href="#">Staff</a></li>

            </ul>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#" >SQI Schorlarships</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#" >News</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#" >Contact</a>
          </li>
        </ul>
      </div>
      {/* </div> */}
    </nav>
  )
}

export default Navbar;