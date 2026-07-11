import google from "./assets/google.png";
import Interswitch from "./assets/Interswitch.png";
import Andela from "./assets/Andela.png";
import Microsoft from "./assets/Microsoft_logo.png";
import Paystack from "./assets/Paystack.png";
import Brew from "./assets/brewery.png";
import Wema from './assets/Wema-Bank-Logo.png'
import CreditLoan from './assets/clan-logo.png'
import Eddozier from './assets/edozzier.png'
import Moneymie from './assets/moneymie.png'
import Army from './assets/Nigerian_Army.png'
import Aella from './assets/aella-credit.png'

import "./Alumni.css";

function Alumni() {
  return (
    <section className="alumni">
      <div className="alumni-container">

        <h1>
          Our alumni work at world-class companies around the world including
        </h1>

        <div className="company-logos">

          <img src={google} alt="Google" />
          <img src={Interswitch} alt="interswitch" />
          <img src={Andela} alt="Microsoft" />
          <img src={Microsoft} alt="PayPal" />

          <img src={Paystack} alt="Andela" />
          <img src={Brew} alt="Interswitch" />
          <img src={Wema} alt="Flutterwave" />
          <img src={CreditLoan} alt="Brew" />

          <img src={Eddozier} alt="eddozier" />
          <img src={Moneymie} alt="Moneymie" />
          <img src={Army} alt="Army" />
          <img src={Aella} alt="Aella" />


        </div>

      </div>
    </section>
  );
}

export default Alumni;