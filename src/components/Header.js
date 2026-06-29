import { useState } from 'react';
import {LOGO_URL,CARD_URL} from '../utils/constant';
import { Link } from 'react-router-dom';
const HeaderComponent = () => {
    const [buttoname, setButtonName] = useState("Login");
  return (
    <div className="header">
      <div className="logo">
        <img className="logo-image" src={LOGO_URL} />
      </div>
      <div className="nav-items">
        <ul>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact-us">Contact Us</Link>
          <li><img className='cart-image' src={CARD_URL}/></li>
          <button className='login-btn' onClick={()=> {buttoname === "Login" ? setButtonName('Logout') : setButtonName('Login')}}>{buttoname}</button>
        </ul>
      </div>
    </div>
  );
};

export default HeaderComponent;