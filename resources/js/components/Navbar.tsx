import { useState } from 'react';
import '../../css/navbar.css';

export function Navbar() {
    const [openMenu, setOpenMenu] = useState(false);

    return (
        <div className="menu">
            <nav>
                <a href="#home">
                    {' '}
                    <img src="/images/logo.svg" alt="logo" />
                </a>

                <div className={openMenu ? 'links links-open' : 'links'}>
                    <a href="#projet" className="link">
                        Projet Actuel
                    </a>
                    <a href="#simulateur" className="link">
                        Simulateur
                    </a>
                    <a href="#paiement" className="link">
                        Paiement USSD
                    </a>
                    <a href="#agro" className="link">
                        Agro-Tracker
                    </a>
                </div>

                <a href="#acheter" className="button-achat">
                    Acheter
                    <img src="/images/arrow.svg" alt="flèche" />
                </a>

                <button
                    onClick={() => setOpenMenu(!openMenu)}
                    className="hamburger-menu"
                >
                    <img src="/images/hamburger.svg" alt="menu" />
                </button>
            </nav>
        </div>
    );
}
