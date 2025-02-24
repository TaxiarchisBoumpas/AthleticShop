import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import Form from 'react-bootstrap/Form';
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage1 from  'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/andriko_fouter_2.png';
import ExampleCarouselImage2 from  'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/ginekeia_papoutsia_1.png';
import ExampleCarouselImage3 from  'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/Screenshot_2025-02-24_194709.jpg';
import backgroundImage from 'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/minimalist-gray-f8tfvmsugbfylndq.jpg';
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ListGroup from 'react-bootstrap/ListGroup';




function Clothing_men() {
    const handleAuth = () => {
        
        axios.get('http://localhost:3000/Home', {
            headers: {
                'access-token': localStorage.getItem("token")
            }
        })
        .then (res => console.log(res))
        .catch (err => console.log(err));
    }

    const renderTooltip = (props) => (
        <Tooltip id="button-tooltip" {...props}>
          Sign In / Sign Up
        </Tooltip>
      );
      const renderTooltip2 = (props) => (
        <Tooltip id="button-tooltip" {...props}>
          Shopping Cart
        </Tooltip>
      );

   

      return (
        <div
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "100vh",
            color: "white", // Για καλύτερη ορατότητα του κειμένου
          }}
        >
          <Navbar variant="dark" bg="dark" expand="lg">
            <Container fluid>
              {/* Κατηγορίες στα αριστερά */}
              <Nav className="me-auto">
                <NavDropdown
                  id="nav-dropdown-dark-example"
                  title="Mens"
                  menuVariant="dark"
                >
                  <NavDropdown.Item as={Link} to="Clothing_men.js">
                    Clothing
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="Shoes_men.js">
                    Shoes
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="Accessories_men.js">
                    Accessories
                  </NavDropdown.Item>
                </NavDropdown>
                <NavDropdown
                  id="nav-dropdown-dark-example"
                  title="Womens"
                  menuVariant="dark"
                >
                  <NavDropdown.Item as={Link} to="Clothing_women.js">
                    Clothing
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="Shoes_women.js">
                    Shoes
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="Accessories_women.js">
                    Accessories
                  </NavDropdown.Item>
                </NavDropdown>
                <NavDropdown
                  id="nav-dropdown-dark-example"
                  title="Kids"
                  menuVariant="dark"
                >
                  <NavDropdown.Item as={Link} to="Clothing_kids.js">
                    Clothing
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="Shoes_kids.js">
                    Shoes
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="Accessories_kids.js">
                    Accessories
                  </NavDropdown.Item>
                </NavDropdown>
              </Nav>

              <Navbar.Brand
                as={Link}
                to="/Home"
                className="mx-auto"
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  position: "relative",
                  right: "120px",
                  color: "#059212",
                }}
              >
                ATHLETIC SHOP
              </Navbar.Brand>

              <div className="d-flex">
                <OverlayTrigger
                  placement="bottom"
                  delay={{ show: 250, hide: 400 }}
                  overlay={renderTooltip}
                >
                  <Button
                    variant="success"
                    style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                    href="/"
                  >
                    🗝️
                  </Button>
                </OverlayTrigger>

                <OverlayTrigger
                  placement="bottom"
                  delay={{ show: 250, hide: 400 }}
                  overlay={renderTooltip2}
                >
                  <Button
                    variant="success"
                    style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                    href="/"
                  >
                    🛒
                  </Button>
                </OverlayTrigger>

                <Form className="d-flex">
                  <Form.Control
                    type="search"
                    placeholder="Search"
                    className="me-2"
                    aria-label="Search"
                  />
                  <Button variant="outline-success">Search</Button>
                </Form>
              </div>
            </Container>
          </Navbar>

          <Container className="mt-4">
  <Row className="justify-content-center g-4"> 
    <Col md={4}>
      <Card style={{ width: "100%", height: "40rem" }}>
        <Card.Img variant="top" src={ExampleCarouselImage1} />
        <Card.Body>
          <Card.Title>Card Title</Card.Title>
          <Card.Text>
            Some quick example text to build on the card title and make up
            the bulk of the card's content.
          </Card.Text>
        </Card.Body>
        <ListGroup className="list-group-flush">
          <ListGroup.Item>Cras justo odio</ListGroup.Item>
          <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
          <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
        </ListGroup>
        <Card.Body>
          <Card.Link href="#">Card Link</Card.Link>
          <Card.Link href="#">Another Link</Card.Link>
        </Card.Body>
      </Card>
    </Col>

    <Col md={4}>
      <Card style={{ width: "100%", height: "40rem" }}>
        <Card.Img variant="top" src={ExampleCarouselImage2} />
        <Card.Body>
          <Card.Title>Card Title</Card.Title>
          <Card.Text>
            Some quick example text to build on the card title and make up
            the bulk of the card's content.
          </Card.Text>
        </Card.Body>
        <ListGroup className="list-group-flush">
          <ListGroup.Item>Cras justo odio</ListGroup.Item>
          <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
          <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
        </ListGroup>
        <Card.Body>
          <Card.Link href="#">Card Link</Card.Link>
          <Card.Link href="#">Another Link</Card.Link>
        </Card.Body>
      </Card>
    </Col>

    <Col md={4}>
      <Card style={{ width: "100%", height: "40rem" }}>
        <Card.Img variant="top" src={ExampleCarouselImage3} />
        <Card.Body>
          <Card.Title>Card Title</Card.Title>
          <Card.Text>
            Some quick example text to build on the card title and make up
            the bulk of the card's content.
          </Card.Text>
        </Card.Body>
        <ListGroup className="list-group-flush">
          <ListGroup.Item>Cras justo odio</ListGroup.Item>
          <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
          <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
        </ListGroup>
        <Card.Body>
          <Card.Link href="#">Card Link</Card.Link>
          <Card.Link href="#">Another Link</Card.Link>
        </Card.Body>
      </Card>
    </Col>
  </Row>
</Container>


          

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "20px",
              gap: "15px", // Απόσταση μεταξύ των εικονιδίων
            }}
          >
            <a
              href="https://www.youtube.com/watch?v=LvvL0sXYiBk&pp=ygUlzrLOsc-CIM6yzrHPgiDOvyDPgM6xz4HOsc-DzrrOtc-FzrHPgg%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook size={30} color="#4267B2" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram size={30} color="#C13584" />
            </a>
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter size={30} color="#1DA1F2" />
            </a>
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTiktok size={30} color="black" />
            </a>
          </div>
        </div>
      );
    

       
}
export default Clothing_men;
