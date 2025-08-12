import { PRODUCT_DATA } from "@/dummyData";
import { Button } from "antd/es";
import React from "react";

const ProductInformation: React.FC = () => {
  const productData = PRODUCT_DATA;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: "40px",
        alignItems: "flex-start",
      }}
    >
      {/* Left Column - Text */}
      <div style={{ flex: "1 1 500px", maxWidth: "800px" }}>
        <p
          style={{
            fontSize: "16px",
            color: "#9E9E9E",
            marginBottom: "8px",
            fontWeight: 500,
          }}
        >
          {productData.series}
        </p>
        <h1
          style={{
            fontSize: "32px",
            color: "#FF6600",
            margin: "0 0 8px 0",
            fontWeight: 700,
          }}
        >
          {productData.title}
        </h1>
        <p
          style={{
            fontSize: "16px",
            color: "#9E9E9E",
            marginBottom: "20px",
            fontWeight: 500,
          }}
        >
          {productData.variants}
        </p>
        <p
          style={{
            fontSize: "14px",
            lineHeight: "1.6",
            color: "#666",
            fontWeight: 400,
          }}
        >
          {productData.description}
        </p>
      </div>

      {/* Right Column - Image */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fff",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            width: "447px",
            height: "342px",
            border: "1px solid #ccc",
            borderRadius: "10px",
          }}
        >
          <img
            src={productData.imageUrl}
            alt={productData.title}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
            }}
          />
        </div>
        <div style={{ marginTop: "20px", width: "100%" }}>
          {productData.actions.map((action, idx) => (
            <Button
              key={idx}
              type="default"
              style={{
                border: "1px solid #7B57FF",
                color: "#7B57FF",
                width: "100%",
                marginBottom: idx < productData.actions.length - 1 ? "10px" : "0",
              }}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductInformation;
