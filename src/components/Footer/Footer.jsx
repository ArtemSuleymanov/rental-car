import { Link } from 'react-router-dom';
import s from './Footer.module.css';

export const Footer = () => {
    return (
        <footer className={s.footer}>
            <div className={s.container}>
                <div className={s.top}>
                    <div className={s.brand}>
                        <Link to="/" className={s.logo}>
                            <strong>Rental</strong>Car
                        </Link>
                        <p className={s.description}>
                            Reliable and budget-friendly rentals for any journey.
                        </p>
                    </div>

                    <div className={s.column}>
                        <h4 className={s.title}>Navigation:</h4>
                        <ul className={s.list}>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/catalog">Catalog</Link></li>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/register">Register</Link></li>
                        </ul>
                    </div>

                    <div className={s.column}>
                        <h4 className={s.title}>Contacts:</h4>
                        <ul className={s.list}>
                            <li><a href="mailto:support@rentalcar.com">support@rentalcar.com</a></li>
                            <li><a href="tel:+380000000000">+38 (000) 000-00-00</a></li>
                            <li>24/7 Customer Support</li>
                        </ul>
                    </div>
                </div>

                <div className={s.bottom}>
                    <span>© {new Date().getFullYear()} RentalCar. All rights reserved.</span>
                    <div className={s.legal}>
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;