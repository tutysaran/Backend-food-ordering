// Customcard.js
import React, { useEffect, useState } from "react";
import { Card } from "antd";
import { useSearch } from "../../context/SearchContext";
import { useNavigate } from "react-router-dom"; // Add this
import "bootstrap/dist/css/bootstrap.min.css";


const { Meta } = Card;

const Customcard = () => {
  const [foods, setFoods] = useState([]);
  const { searchTerm } = useSearch();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://create-api-liard.vercel.app/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setFoods(data);
        } else if (Array.isArray(data.products)) {
          setFoods(data.products);
        } else {
          setFoods([]);
        }
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const filteredFoods = foods.filter((food) =>
    food.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid mt-5 text-center">
      <div className="row">
        {filteredFoods.length === 0 && <p>No food items found.</p>}
        {filteredFoods.map((food, index) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={index}>
            <Card
              hoverable
              style={{
                height: "100%",
                borderRadius: "10px",
                boxShadow: "8px 10px 12px rgba(0, 0, 0, 0.15)",
                overflow: "hidden",
              }}
              cover={
                <img
                  src={food.image || food.images || "https://via.placeholder.com/300"}
                  alt={food.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                  }}
                />
              }
            >
              <Meta title={<b>{food.name}</b>} />
              <p className="mt-2 mb-1"><b>Price:</b> ₹{food.price || 0}</p>
              <p><b>Rating:</b> {"⭐".repeat(Number(food.rating) || 0)}</p>
              <p><b>Description:</b> {food.description || "No description"}</p>
              <p><b>Category:</b> {food.category || "Uncategorized"}</p>
              <button className="btn btn-primary mt-2" onClick={() => navigate(`/details/${food._id}`)}>
                View Details
              </button>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Customcard;
