import React from 'react'
import Carousel from 'react-bootstrap/Carousel'

function Cards() {
  return (
    <div>
      <h1>Meilleures ventes dans Jeux et Jouets</h1>

      <Carousel>
        <Carousel.Item>
          <div className="carousel-img-wrapper">
            <img
              src="https://m.media-amazon.com/images/I/81eifPcwlRL._AC_SY200_.jpg"
              alt="slide 1"
            />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-img-wrapper">
            <img
              src="https://m.media-amazon.com/images/I/81Pfuow1T8L._AC_SY200_.jpg"
              alt="slide 2"
            />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-img-wrapper">
            <img
              src="https://m.media-amazon.com/images/I/81IK1GabepL._AC_SY200_.jpg"
              alt="slide 3"
            />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-img-wrapper">
            <img
              src="https://m.media-amazon.com/images/I/71ddjhLLcFL._SX3000_.jpg"
              alt="slide 4"
            />
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-img-wrapper">
            <img
              src="https://m.media-amazon.com/images/I/81zsFBIBZgL._SX3000_.jpg"
              alt="slide 5"
            />
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
  )
}

export default Cards
