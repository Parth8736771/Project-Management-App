import React, { Component } from "react";
import {
    Collapse,
    Navbar,
    NavbarBrand,
    NavbarToggler,
    NavItem,
    NavLink,
    Button,
} from "reactstrap";
import { Link } from "react-router-dom";
import "./NavMenu.css";

export class NavMenu extends Component {
    static displayName = NavMenu.name;

    constructor(props) {
        super(props);

        this.toggleNavbar = this.toggleNavbar.bind(this);
        this.toggleTheme = this.toggleTheme.bind(this);
        this.state = {
            collapsed: true,
            isDark: localStorage.getItem("theme") === "dark",
        };
    }

    componentDidMount() {
        this.applyTheme();
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.isDark !== this.state.isDark) {
            this.applyTheme();
        }
    }

    applyTheme() {
        document.body.className = this.state.isDark ? "dark" : "";
    }

    toggleNavbar() {
        this.setState({
            collapsed: !this.state.collapsed,
        });
    }

    toggleTheme() {
        const newIsDark = !this.state.isDark;
        this.setState({ isDark: newIsDark });
        localStorage.setItem("theme", newIsDark ? "dark" : "light");
    }

    render() {
        return (
            <header>
                <Navbar
                    className="navbar-expand-sm navbar-toggleable-sm ng-white border-bottom box-shadow mb-3"
                    container
                    light
                >
                    <NavbarBrand tag={Link} to="/">
                        Parth P.
                    </NavbarBrand>
                    <NavbarToggler
                        onClick={this.toggleNavbar}
                        className="mr-2"
                    />
                    <Collapse
                        className="d-sm-inline-flex flex-sm-row-reverse"
                        isOpen={!this.state.collapsed}
                        navbar
                    >
                        <Button
                            color="secondary"
                            onClick={this.toggleTheme}
                            className="ml-2"
                        >
                            {this.state.isDark ? "Light" : "Dark"} Mode
                        </Button>
                        <ul className="navbar-nav flex-grow">
                            <NavItem>
                                <NavLink
                                    tag={Link}
                                    className="text-dark"
                                    to="/"
                                >
                                    Home
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    tag={Link}
                                    className="text-dark"
                                    to="/dashboard"
                                >
                                    Dashboard
                                </NavLink>
                            </NavItem>
                            <NavItem>
                                <NavLink
                                    tag={Link}
                                    className="text-dark"
                                    to="/counter"
                                >
                                    Counter
                                </NavLink>
                            </NavItem>
                        </ul>
                    </Collapse>
                </Navbar>
            </header>
        );
    }
}
