import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from './../images/logo.png';

function Header() {
    return (
        <div>
            <Navbar bg="light" expand="lg" className="ai-card ai-border-gradient" style={{ borderRadius: 12, marginTop: 12, marginBottom: 12 }}>
                <Container>
                    <Navbar.Brand as={Link} to={'/'}>
                        <img src={logo} width={25} alt="logo" />
                        <span className="ms-2 ai-gradient-text ai-glow">Jaimin Patel</span>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto ">
                            <Nav.Link as={Link} to={'/'} className="ai-button ms-2">Home</Nav.Link>
                            <Nav.Link as={Link} to={'/education'} className="ai-button ms-2">Education</Nav.Link>
                            <Nav.Link as={Link} to={'/experience'} className="ai-button ms-2">Experience</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    );
}

export default Header;