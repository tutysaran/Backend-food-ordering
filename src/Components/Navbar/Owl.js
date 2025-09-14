// Owl.js
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'; // Import icons

// Custom Arrow Components
const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <div
      onClick={onClick}
      style={{
        position: 'absolute',
        right: '25px',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '30px',
        zIndex: 2,
        color: 'white',
        cursor: 'pointer',
      }}
    >
      <FaArrowRight />
    </div>
  );
};

const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div
      onClick={onClick}
      style={{
        position: 'absolute',
        left: '25px',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '30px',
        zIndex: 2,
        color: 'white',
        cursor: 'pointer',
      }}
    >
      <FaArrowLeft />
    </div>
  );
};

const Owl = () => {
  const images = [
    // 'https://i.pinimg.com/originals/75/e5/b5/75e5b53686618d79417e44325f01a599.gif',
    'https://i.pinimg.com/originals/d9/96/70/d996706eac2d91ca179f26aae6f446fd.gif',
    'https://media.istockphoto.com/id/1676097087/photo/pastel-de-tres-leches-three-milk-cake-latin-america-bakery-with-strawberries.webp?a=1&b=1&s=612x612&w=0&k=20&c=os86WhBDtneHAb2wlLI7LkMmcTnoY0dBDdvhCHmDy2Q=',
    'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=1400&h=933&dpr=2',
    'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1400&h=933&dpr=2',
    'https://images.pexels.com/photos/1618893/pexels-photo-1618893.jpeg?auto=compress&cs=tinysrgb&w=1400&dpr=2&h=933',
    'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1400&h=933&dpr=2',
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div style={{ width: '100%', maxWidth: '1400px', margin: 'auto', marginTop: '20px', position: 'relative' }}>
      <Slider {...settings}>
        {images.map((url, index) => (
          <div key={index}>
            <img
              src={url}
              alt={`Slide ${index}`}
              style={{
                width: '100%',
                height: '600px',
                objectFit: 'cover',
                borderRadius: '10px',
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Owl;
