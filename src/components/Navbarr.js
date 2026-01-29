import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import 'flag-icons/css/flag-icons.min.css';

function AmazonNavbar() {
  return (
    <Navbar expand="lg" className="amazon-navbar px-3">
      <Container fluid>

      
        <Navbar.Brand href="#" className="amazon-logo">
         <img
    src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
    alt="Amazon"
    className="amazon-logo-img"
  />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="amazon-navbar" />
        <Navbar.Collapse id="amazon-navbar">

          {/* Search */}
          <Form className="d-flex amazon-search mx-auto">
            <Form.Control
              type="search"
              placeholder="Rechercher Amazon.fr"
            />
            <Button>🔍</Button>
          </Form>

          {/* Right menu */}
          <Nav className="ms-auto align-items-center">
            <Nav.Link className="amazon-link"><span class="fi fi-fr"></span>  🇫🇷 FR</Nav.Link>

            <Nav.Link className="amazon-link">
              Bonjour,<br />
              <strong>Compte et listes</strong>
            </Nav.Link>

            <Nav.Link className="amazon-link">
              Retours<br />
              <strong>et commandes</strong>
            </Nav.Link>

            <Nav.Link className="amazon-link">
              🛒 <strong>Panier</strong>
            </Nav.Link>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AmazonNavbar;

