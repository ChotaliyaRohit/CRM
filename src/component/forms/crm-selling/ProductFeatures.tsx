import { PRODUCT_FEATURES_DATA } from "@/dummyData";
import { Button } from "antd";
import React from "react";

const ProductFeatures: React.FC = () => {
  
  const productData  = PRODUCT_FEATURES_DATA;
  
  const styles = {
    price: { fontSize: "36px", color: "#16B364", margin: "0 0 10px 0", fontWeight: 600 },
    text: { fontSize: "14px", color: "#9E9E9E", fontWeight: 500, margin: "0 0 10px 0" },
    heading: { fontSize: "18px", color: "#00B5B8", fontWeight: 700, margin: "0 0 20px 0" },
    list: { fontSize: "14px", color: "#333333", lineHeight: "1.6" },
    imageWrapper: {
      width: "447px",
      height: "342px",
      border: "1px solid #ccc",
      borderRadius: "10px",
    },
    button: {
      border: "1px solid #7B57FF",
      color: "#7B57FF",
      width: "100%",
      marginBottom: "10px",
    },
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: "40px", alignItems: "flex-start" }}>
      {/* Left Info Section */}
      <div style={{ display: "flex", flexDirection: "row", maxWidth: "800px" }}>
        <div style={{ flex: 1, padding: "20px" }}>
          <h2 style={styles.price}>Rs. {productData.price.toLocaleString()}</h2>
          <p style={styles.text}>Available qty: {productData.availability}</p>
          <p style={styles.text}>Min qty to order: {productData.minQty}</p>
          <p style={styles.text}>Max qty to order: {productData.maxQty}</p>
          <p style={styles.text}>Unit of measurement: {productData.unit}</p>
          <p style={styles.text}>Time required to deliver: {productData.deliveryTime}</p>
          <p style={styles.text}>Warranty: {productData.warranty} Years</p>
          <p style={{ ...styles.text, margin: 0 }}>Manufacturer: {productData.manufacturer}</p>
        </div>

        {/* Features */}
        <div style={{ flex: 2, padding: "20px" }}>
          <h3 style={styles.heading}>Key Features Includes:</h3>
          <ul style={styles.list}>
            {productData.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Image + Buttons */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#fff", flexDirection: "column" }}>
        <div style={styles.imageWrapper}>
          <img
            src="/images/machine-image.png"
            alt="DX 60 DX 100"
            style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
          />
        </div>
        <div style={{ marginTop: "20px", width: "100%" }}>
          <Button type="default" style={styles.button}>Download Brochure</Button>
          <br />
          <Button type="default" style={styles.button}>Make an Enquiry</Button>
          <br />
          <Button type="default" style={{ ...styles.button, marginBottom: 0 }}>Download General Catalog</Button>
        </div>
      </div>
    </div>
  );
};

export default ProductFeatures;
