
import software from "./assets/software-engineering-630x330-1.webp";
import data from "./assets/DATA science-SQI.jpg";
import uiux from "./assets/UIUX.jpg";
import digital from "./assets/digital workspace.jpg";
import "./TopCourses.css";
function TopCourses() {
    return (

        <section className="top-courses">
            <div className="top-courses-container">
                <div className="top-course-heading">
                    <div className="section2">
                            <h1>Our Top Courses</h1>

                            <p>Take a look at some of our popular courses</p>

                            <a href="#">View all Courses →</a>
                    </div>
                </div>
                <div className="course-row">
                    <div className="course-card blue-card">
                        <img src={software} alt="Software Engineering" />
                        <h2>Software Engineering <span>+ AI</span></h2>
                        <p>

                            Software Engineering is one of the most in-demand jobs across the globe today.

                        </p>
                        <p>

                            Software Engineers are also known as programmers, developers or coders. They are the ones behind all the apps and software you use today.

                        </p>
                        <a href="#">Learn More →</a>
                    </div>
                    <div className="course-card yellow-card">
                        <img src={data} alt="Data Science" />
                        <h2>Data Science & Analysis <span>+ AI</span></h2>
                        <p>

                            The eruption of data is transforming individuals and businesses. Companies either big or small are now expecting their business decisions to be based on data-led insight.

                        </p>
                        <p>

                            Data specialists have a tremendous impact on business strategies and marketing tactics because everyone now depends on data to formulate improved strategies.

                        </p>
                        <a href="#">Learn More →</a>

                    </div>
                </div>
                <div className="course-row">
                    <div className="course-card pink-card">
                        <img src={uiux} alt="UI UX Design" />
                        <h2>UI/UX Design</h2>
                        <p>

                            More than ever before individuals and businesses are relying on digital products and services.

                        </p>
                        <p>

                            UI/UX Designers create beautiful, functional and user-friendly digital experiences for websites and mobile applications.

                        </p>
                        <a href="#">Learn More →</a>
                    </div>
                    <div className="course-card purple-card">
                        <img src={digital} alt="Digital Literacy" />
                        <h2>Digital Literacy</h2>
                        <p>

                            This course equips learners with the practical digital skills needed for school, work and business.

                        </p>
                        <p>

                            Learn how to confidently use computers, the internet, Microsoft Office and other essential digital tools.

                        </p>
                        <a href="#">Learn More →</a>
                    </div>
                </div>
            </div>
        </section>
    );

}
export default TopCourses;