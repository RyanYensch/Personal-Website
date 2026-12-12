import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const links = [
    { to: "/projects", label: "Projects" },
    { to: "/courses", label: "Courses" },
    { to: "/career", label: "Career" },
    { to: "/links", label: "Contact" },
];

export default function Navbar() {
    const { pathname } = useLocation();
    // Reset the mobile menu when changing pages.
    return <Navigation key={pathname} />;
}

function Navigation() {
    const [open, setOpen] = useState(false);
    const navRef = useRef<HTMLElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
                toggleRef.current?.focus();
            }
        };
        const closeOutside = (event: PointerEvent) => {
            if (event.target instanceof Node && !navRef.current?.contains(event.target)) setOpen(false);
        };
        const desktop = window.matchMedia("(min-width: 721px)");
        const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
        document.addEventListener("keydown", closeOnEscape);
        document.addEventListener("pointerdown", closeOutside);
        desktop.addEventListener("change", closeOnDesktop);
        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            document.removeEventListener("pointerdown", closeOutside);
            desktop.removeEventListener("change", closeOnDesktop);
        };
    }, [open]);

    return (
        <header className="navbar">
            <nav className="navbar-container" aria-label="Main navigation" ref={navRef}>
                <Link className="navbar-name-link" to="/" onClick={() => setOpen(false)}>
                    <img className="navbar-logo" src="/branding/ryan-logo.svg" alt="" width={36} height={36} />
                    Ryan Yensch
                </Link>
                <button ref={toggleRef} className="navbar-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
                    {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>
                <ul id="nav-links" className={`navbar-links${open ? " open" : ""}`}>
                    {links.map(({ to, label }) => (
                        <li key={to}><NavLink className="navbar-item-link" to={to} onClick={() => setOpen(false)}>{label}</NavLink></li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
