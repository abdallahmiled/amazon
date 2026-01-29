import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from './ExampleCarouselImage';
function Page() {
  return (
    <div> 
      <Carousel className="amazon-carousel" fade>
  
  <Carousel.Item>
    <div className="carousel-img-wrapper">
      <img
        src="https://m.media-amazon.com/images/I/81mu+gW9dCL._SX3000_.jpg"
        alt="slide 1"
      />
    </div>
  </Carousel.Item>

  <Carousel.Item>
    <div className="carousel-img-wrapper">
      <img
        src="https://m.media-amazon.com/images/I/61Ki2kkIbpL._SX3000_.jpg"
        alt="slide 2"
      />
    </div>
  </Carousel.Item>

  <Carousel.Item>
    <div className="carousel-img-wrapper">
      <img
        src="https://m.media-amazon.com/images/I/51yfFsGcyOL._SX3000_.jpg"
        alt="slide 3"
      />
    </div>
  </Carousel.Item>

  <Carousel.Item>
    <div className="carousel-img-wrapper">
      <img
        src="https://m.media-amazon.com/images/I/81zsFBIBZgL._SX3000_.jpg"
        alt="slide 4"
      />
    </div>
  </Carousel.Item>

  <Carousel.Item>
    <div className="carousel-img-wrapper">
      <img
        src="https://m.media-amazon.com/images/I/71ddjhLLcFL._SX3000_.jpg"
        alt="slide 5"
      />
    </div>
  </Carousel.Item>

</Carousel>

    </div>
  )
}

export default Page