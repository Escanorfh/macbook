import React from 'react';
import "./Navbar.css"
import {NavLinks} from "../constants/index.js";
const Navbar = () => {

    return(
        <header >

            <nav>
                <img src="/logo.svg" alt="Apple_logo"/>

                <ul>
                    {NavLinks.map(({label}) =>(
                        <li key={label}>
                            <a href={label}>{label}</a>
                        </li>
                        )
                    )}
                </ul>

                <div className="flex-center gap-3">
                    <button>
                        <img src="/search.svg" alt="Apple_logo" />
                    </button>
                    <button>
                        <img src="/cart.svg" alt="Apple_logo" />
                    </button>
                </div>
            </nav>
        </header>
    )
}

export default Navbar;