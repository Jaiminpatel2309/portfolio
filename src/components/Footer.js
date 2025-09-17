import { Link } from "react-router-dom";

function Footer() {
    return (
        <div className="container-fluid bg-light ai-card ai-border-gradient" style={{ borderRadius: 12 }}>
            <footer className="py-3">
                <ul className="nav justify-content-center border-bottom pb-3 mb-3">
                    <li className="nav-item"><Link to={'/'} className="nav-link px-2 ai-button">Home</Link></li>
                    <li className="nav-item"><Link to={'/education'} className="nav-link px-2 ai-button">Education</Link></li>
                    <li className="nav-item"><Link to={'/experience'} className="nav-link px-2 ai-button">Experience</Link></li>
                </ul>
                <p className="text-center text-muted">© 2022 | Jaimin Patel</p>
            </footer>
        </div>
    );
}

export default Footer;