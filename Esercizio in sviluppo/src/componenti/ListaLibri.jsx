import { Component } from 'react'
import { Col, Form, Row } from 'react-bootstrap'
import SingoloLibro from './SingoloLibro'

class ListaLibri extends Component {
  state = {
    ricerca: '',
  }

  // input controllato: il valore sta nello state e si aggiorna a ogni lettera
  cambiaRicerca = (e) => {
    this.setState({ ricerca: e.target.value })
  }

  render() {
    // tengo solo i libri che nel titolo contengono quello che ho scritto
    const libriTrovati = this.props.books.filter((libro) =>
      libro.title.toLowerCase().includes(this.state.ricerca.toLowerCase()),
    )

    return (
      <>
        <Form.Group className="mb-3" controlId="ricerca">
          <Form.Label>Cerca un libro</Form.Label>
          <Form.Control
            type="search"
            placeholder="Scrivi il titolo..."
            value={this.state.ricerca}
            onChange={this.cambiaRicerca}
          />
        </Form.Group>

        <Row className="g-3">
          {libriTrovati.map((libro) => (
            <Col xs={12} sm={6} md={4} lg={3} key={libro.asin}>
              <SingoloLibro book={libro} />
            </Col>
          ))}
        </Row>
      </>
    )
  }
}

export default ListaLibri
