import axios from 'axios'
import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import Form from 'react-bootstrap/Form';

function Home() {
    const handleAuth = () => {
        
        axios.get('http://localhost:8081/checkauth', {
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
        <Navbar variant="dark" bg="dark" expand="lg">
            <Container fluid>
                <Navbar.Brand  href="#home">EDO EINAI TIS MIRELAS</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbar-dark-example" />
                <Navbar.Collapse id="navbar-dark-example">
                    <Nav>
                        <NavDropdown
                            id="nav-dropdown-dark-example"
                            title="Mens"
                            menuVariant="dark"
                    >
                            <NavDropdown.Item href="#action/3.1">Clothing</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.2">
                                Shoes
                            </NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.3">Accessories</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>

                    <Nav>
                        <NavDropdown
                            id="nav-dropdown-dark-example"
                            title="Womens"
                            menuVariant="dark"
                    >
                            <NavDropdown.Item href="#action/3.1">Clothing</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.2">
                                Shoes
                            </NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.3">Accessories</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>

                    <Nav>
                        <NavDropdown
                            id="nav-dropdown-dark-example"
                            title="Kids"
                            menuVariant="dark"
                    >
                            <NavDropdown.Item href="#action/3.1">Clothing</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.2">
                                Shoes
                            </NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.3">Accessories</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>

                <OverlayTrigger
                    placement="bottom"
                    delay={{ show: 250, hide: 400 }}
                    overlay={renderTooltip}
                >
                    <Button  variant="success" style={{ marginRight: "10px" ,backgroundColor: "#2F4F4F"}} href = "/">🗝️</Button>
                </OverlayTrigger>

                <OverlayTrigger
                    placement="bottom"
                    delay={{ show: 250, hide: 400 }}
                    overlay={renderTooltip2}
                >
                    <Button  variant="success" style={{ marginRight: "10px" ,backgroundColor: "#2F4F4F"}} href = "/">🛒</Button>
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

            </Container>
        </Navbar>
        
    );
}

export default Home;
