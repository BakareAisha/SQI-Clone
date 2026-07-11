import HeaderImage from './assets/headerimage.png'
import './Header.css'

function Header() {

    return (
        <header className="header">
            <div className="header-content">
                <h1>Study to become a global talent</h1>
                <h2>Learn new tech skills using a world-class curriculum from top industry expertise an in accredited institutions..</h2>        
                <button>Start Now</button>
            </div>

            <div className="header-image">
                <img src={HeaderImage} alt="Header" />
            </div>
        </header>
    )
}

export default Header