import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const About = () => {
  const dishImages = [
    {
      src: "https://i.pinimg.com/736x/de/9a/df/de9adf494b32db14c5107da4c9ad2922.jpg",
      title: "NOODLES",
      rating: "⭐⭐⭐⭐⭐",
      description:
        "Stir-fried noodles loaded with colorful veggies, tossed in soy and chili sauce – a tasty vegetarian treat!"
    },
    {
      src: "https://i.pinimg.com/736x/15/13/98/151398d28549908002303bc0201bf2f8.jpg",
      title: "CHICKEN BIRYANI",
      rating: "⭐⭐⭐⭐⭐",
      description:
        "Fiery and flavorful chicken biryani cooked with bold spices, green chilies, and rich masala – a perfect choice for spice lovers!"
    },
    {
      src: "https://i.pinimg.com/736x/0f/69/07/0f69077ffe9ce4616614c2f391359e58.jpg",
      title: "SAMOSA",
      rating: "⭐⭐⭐⭐⭐",
      description:
        "Savory chicken mince blended with traditional spices, wrapped in a crunchy samosa shell – perfect for meat lovers!"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div>
      {/* Top Section */}
      <div className="container mt-5">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <h2 style={{ color: "black" }}>
              <b>
                உணவே மருந்து, உணவே விருந்து,<br />
                உணவின்றி வாழ்க்கை அசைவது விருந்து.<br />
                சுவையோடு வந்தால் மனம்தான் மகிழும்,<br />
                சரியாக சாப்பிட்டால்; வாழ்நாள் நீளும்!
              </b>
            </h2>
            <button className="btn btn-primary mt-4" style={{ fontSize: "20px", width: "150px" }}>
              Read More ➟
            </button>
          </div>

          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src="https://i.pinimg.com/736x/a1/90/c3/a190c3494941470c0182d65c50b77b55.jpg"
              className="img-fluid rounded shadow w-100"
              alt="Restaurant"
              style={{ height: "400px", objectFit: "cover" }}
            />
          </div>

          <div className="text-center mt-5">
            <img
              src="https://t3.ftcdn.net/jpg/05/62/06/74/240_F_562067427_o9Tc8dAT1nIE5gNdAVHpgnUTbWvp1Rxr.jpg"
              alt="Food Icon"
              className="rounded-circle shadow"
              style={{ width: "140px", height: "150px", objectFit: "cover" }}
            />
            <h1 className="mt-3">Our Special Dish</h1>
          </div>

          <div className="col-12 mt-4">
            <Slider {...settings}>
              {dishImages.map((dish, index) => (
                <div
                  key={index}
                  className="p-2 text-center d-flex flex-column align-items-center"
                >
                  <div
                    style={{
                      width: "100%",
                      height: "450px",
                      overflow: "hidden",
                      borderRadius: "15px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#f8f9fa"
                    }}
                  >
                    <img
                      src={dish.src}
                      alt={dish.title}
                      style={{ width: "100%", height: "400px", objectFit: "cover" }}
                    />
                  </div>
                  <h5 className="mt-2">
                    <b>{dish.title}</b>
                  </h5>
                  <p>{dish.rating}</p>
                  <p>{dish.description}</p>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      {/* About / Newsletter / Contact Section */}
      <div className="container-fluid">
        <div className="row mt-5 bg-dark p-4 rounded">
          <div className="col-lg-6 col-sm-12 text-white">
            <h4>About Us</h4>
            <hr style={{ color: "red", width: "100px", marginTop: "-10px" }} />
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum
              exercitationem dolorem labore? Sapiente aperiam exercitationem consequatur.
            </p>
            <p>
              Beatae at hic repellendus pariatur eveniet voluptas fugiat non
              veritatis porro error inventore vel, possimus velit maxime maiores
              consequuntur fugit modi ullam? 
            </p>
          </div>

          <div className="col-lg-3 col-sm-12 text-white">
            <h4>Newsletter</h4>
            <hr style={{ color: "red", width: "100px", marginTop: "-10px" }} />
            <p>
              <b>
                Subscribe to our newsletter for news, updates, and exclusive offers.
              </b>
            </p>
            <input
              type="text"
              placeholder="Enter email"
              className="form-control mb-2"
            />
            <button className="btn btn-danger rounded-pill">Subscribe</button>
          </div>

          <div className="col-lg-3 col-sm-12 text-white">
            <h4>Contact Details</h4>
            <hr style={{ color: "red", width: "100px", marginTop: "-10px" }} />
            <p>
              <i className="fa-solid fa-location-dot me-2" /> 700 5th Avenue, NYC, USA
            </p>
            <p>
              <i className="fa-solid fa-phone-volume me-2" /> 1800-1111-2222
              <br />
              <small className="text-muted">Mon - Fri, 9:00am - 6:30pm</small>
            </p>
            <p>
              <i className="fa-regular fa-envelope me-2" /> booking@example.com
              <br />
              <small className="text-muted">We reply within 24 hrs</small>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
