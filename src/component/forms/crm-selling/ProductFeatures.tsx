import { Button } from "antd";
import React, { useState } from "react";

const ProductFeatures: React.FC = () => {
  const [price] = useState(300000); // Dynamic price
  const [availability] = useState(5); // Dynamic availability
  const [warranty] = useState(10); // Dynamic warranty period

  // Calculate colors dynamically based on availability and price
  const priceColor = price > 500000 ? '#FF0000' : '#00B5B8'; // Red for expensive, blue for cheaper
  const availabilityColor = availability > 0 ? '#00B5B8' : '#FF0000'; // Blue if available, Red if out of stock
  const warrantyColor = warranty > 5 ? '#00B5B8' : '#FF6600'; // Green if warranty is over 5 years, orange if under

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: "40px",
        alignItems: "flex-start",
      }}
    >
 
         <div style={{ display: 'flex', flexDirection: 'row', maxWidth: '800px' }}>
      <div style={{ flex: 1, padding: '20px' }}>
        <h2 style={{ fontSize: '36px', color: '#16B364', margin: '0 0 10px 0', fontWeight: '600' }}>
          Rs. 300,000
        </h2>
        <p style={{ fontSize: '14px',color: '#9E9E9E',  fontWeight: '500', margin: '0 0 10px 0' }}>
          Available qty: 5
        </p>
        <p style={{ fontSize: '14px',color: '#9E9E9E',  fontWeight: '500', margin: '0 0 10px 0' }}>
          Min qty to order: 1
        </p>
        <p style={{ fontSize: '14px',color: '#9E9E9E',  fontWeight: '500', margin: '0 0 10px 0' }}>
          Max qty to order: 5
        </p>
        <p style={{ fontSize: '14px', color: '#9E9E9E', fontWeight: '500', margin: '0 0 10px 0' }}>
          Unit of measurement: mm
        </p>
        <p style={{ fontSize: '14px', color: '#9E9E9E', fontWeight: '500', margin: '0 0 10px 0' }}>
          Time required to deliver: 3 Months
        </p>
        <p style={{ fontSize: '14px', color: '#9E9E9E', fontWeight: '500', margin: '0 0 10px 0' }}>
          Warranty: 10 Years
        </p>
        <p style={{ fontSize: '14px', color: '#9E9E9E', fontWeight: '500', margin: '0' }}>
          Manufacturer: Jyoti
        </p>
      </div>

      {/* Right Section (Key Features) */}
      <div style={{ flex: 2, padding: '20px' }}>
        <h3 style={{ fontSize: '18px', color: '#00B5B8', fontWeight: '700', margin: '0 0 20px 0' }}>
          Key Features Includes:
        </h3>
        <ul style={{ fontSize: '14px', color: '#333333', lineHeight: '1.6' }}>
          <li>Single piece slant bed structure.</li>
          <li>3-axis in upper turret & 2-axis in lower turret.</li>
          <li>Main & secondary high torque electro-spindle.</li>
          <li>High rapid rate allow up to 30m/min.</li>
          <li>Complex part machining in single setup.</li>
          <li>High precision linear motion guideways.</li>
          <li>Linear Glass scale on all axis.</li>
          <li>High-speed electro spindle with C-axis and rigid headstock.</li>
          <li>Ergonomic designed.</li>
          <li>Hydraulic chucking for both spindles.</li>
          <li>Auto and manual coolant system.</li>
          <li>Electrical with quality devices & panel with A.C.</li>
          <li>Centralized & programmable lubrication.</li>
        </ul>
      </div>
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
            src="/images/machine-image.png"
            alt="DX 60 DX 100"
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
            }}
          />
        </div>
        <div style={{ marginTop: "20px" }}>
          <Button
            type="default"
            style={{
              border: "1px solid #7B57FF",
              color: "#7B57FF",
              width: "100%",
              marginBottom: "10px",
            }}
          >
            Download Brochure
          </Button>
          <br />
          <Button
            type="default"
            style={{
              border: "1px solid #7B57FF",
              color: "#7B57FF",
              width: "100%",
              marginBottom: "10px",
            }}
          >
            Make an Enquiry
          </Button>
          <br />
          <Button
            type="default"
            style={{
              border: "1px solid #7B57FF",
              color: "#7B57FF",
              width: "100%",
            }}
          >
            Download General Catalog
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductFeatures;
