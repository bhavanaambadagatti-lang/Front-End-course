import React from "react";

const Body = () => {
  return (
    <div>
      <div>
        <div
          style={{
            height: "50vh",
            width: "20vw",
            backgroundColor: "white",
            borderRadius: "20px",
            padding: "10px",
            textAlign: "center",
            boxShadow: "10px 10px 10px #928989",
            marginBottom:"20px"
          }}
        >
          <img
            src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/lg/CHKZINGER.jpg?ver=77.75"
            alt=""
            style={{ height: "20vh", width:"15vw" }}
          />
          <h1>FREE CLASSIC ZINGER</h1>
          <p>Min order value is a 399</p>
          <p style={{ textDecoration: "underline" }}>View Details</p>
          <button
            style={{
              backgroundColor: "black",
              borderRadius: "20px",
              color: "white",
              border: "none",
              padding: "5px 20px",
            }}
          >
            Apply Offer
          </button>
        </div>
      </div>
    </div>
  );
};

export default Body;
