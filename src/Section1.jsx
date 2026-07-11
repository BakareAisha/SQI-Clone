import './Section1.css'
import National from './assets/ND.jpg'
import Professional from './assets/Professional.jpg'
import Certificate from './assets/Certificate.jpg'

function Section1() {
    return (

        <header className="section1-header">
            <div className="section1-container">
                <p>Start here. Change the world.</p>
            </div>

            <div className="section1-cards">
                <div className="section1-content">
                    <img src={National} alt="National Diploma" />
                    <h2>National Diploma (ND)</h2>
                    <p>
                        The National Diploma (ND) offered at SQI College of ICT is a 2 year approved academic program of the National Board for Technical Education (NBTE) and approved by the Federal Ministry of Education
                    </p>
                    <a href="#">Learn More</a>
                </div>

                <div className="section1-content">
                    <img src={Professional} alt="Professional Diploma" />
                    <h2>Professional Diploma Certificate</h2>
                    <p>
                        The Professional Certificate Program is 1 year practical training with wide range of edge-cutting IT certification courses offered in SQI College of ICT to people who want to advance their career.
                    </p>
                    <a href="#">Learn More</a>
                </div>

                <div className="section1-content">
                    <img src={Certificate} alt="Certificate Program" />
                    <h2>Certificate Program</h2>
                    <p>
                        The Certificate Program is a short-term training, 2 weeks to 6 months with a wide range of edge-cutting IT certification courses offered in SQI College of ICT to people who want to advance their careers.
                    </p>
                    <a href="#">Learn More</a>
                </div>
            </div>
            <div className='section2-cards'>
                <div className="section2-content">
                    <h2>NATIONAL DIPLOMA COURSES</h2>
                    <p><strong>Duration:</strong> 2 Years</p>
                    <p><strong>Certificate:</strong> Both National Diploma and Professional Diploma.</p>
                    <p><strong>Skills:</strong> Academic Institution recognized skills and In-demand professional skills.</p>
                    <p><strong>Entry Requirements:</strong> 100 min in JAMB, 5 Credits in O-Level and Your passion.</p>
                    <p><strong>Required Hardware:</strong> (usually Laptop)</p>
                    <p><strong>Direct Entry:</strong> Yes (Any University)</p>
                    <p><strong>Transcript & Internship:</strong> Yes</p>
                    <p><strong>Access to Alumni Network and Opportunities:</strong> Yes.</p>
                </div>
                <div className="section2-content">
                    <h2>PROFESSIONAL DIPLOMA COURSES</h2>
                    <p><strong>Duration:</strong> 12 Months Courses</p>
                    <p><strong>Certificate:</strong> Professional Diploma</p>
                    <p><strong>Skills:</strong> In-demand professional skills</p>
                    <p><strong>Entry Requirements:</strong> Your passion</p>
                    <p><strong>Required Hardware:</strong> (usually Laptop)</p>
                    <p><strong>Transcript & Internship:</strong> Yes.</p>
                    <p><strong>Access to Alumni Network and Opportunities:</strong> Yes.</p>
                    <p><strong>Access to Credit Unit for Universities:</strong> Yes.</p>
                </div>
                <div className="section2-content">
                    <h2>CERTIFICATE PROGRAM</h2>
                    <p><strong>Duration:</strong> 2 Weeks to 10 Months</p>
                    <p><strong>Certificate:</strong> Certificate Program</p>
                    <p><strong>Skills:</strong> In-demand professional skills</p>
                    <p><strong>Entry Requirements:</strong> Your passion</p>
                    <p><strong>Required Hardware:</strong> (usually Laptop)</p>
                    <p><strong>Transcript & Internship:</strong> No</p>
                    <p><strong>Access to Alumni Network and Opportunities:</strong> Yes.</p>
                </div>
            </div>
        </header>
    )
}
export default Section1
