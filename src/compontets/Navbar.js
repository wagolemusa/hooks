import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <>
            <nav class="navbar navbar-expand-lg navbar-light bg-light">
                <div class="container-fluid">
                    <Link class="navbar-brand" to="/">Reaning React</Link>
                    <button
                        class="navbar-toggler"
                        type="button"
                        data-mdb-toggle="collapse"
                        data-mdb-target="#navbarText"
                        aria-controls="navbarText"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <i class="fas fa-bars"></i>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarText">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                                <a class="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link" to='/fragment'>Fragment</Link>
                            </li>
                            <li class="nav-item">
                            <Link class="nav-link" to='/game'>Tic Tac Game</Link>
                            </li>
                            <li class="nav-item">
                            <Link class="nav-link" to='/products'>Products</Link>
                            </li>
                            <li class="nav-item">
                            <Link class="nav-link" to='/move'>Move</Link>
                            </li>
                            <li class="nav-item">
                            <Link class="nav-link" to='/accordian'>Accordian</Link>
                            </li>
                        </ul>
                        <span class="navbar-text">
                            Navbar text with an inline element
                        </span>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar;

