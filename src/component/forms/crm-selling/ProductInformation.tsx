import { Button } from "antd";
import React from "react";

const ProductInformation: React.FC = () => {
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
          DX Series
        </p>
        <h1
          style={{
            fontSize: "32px",
            color: "#FF6600",
            margin: "0 0 8px 0",
            fontWeight: 700,
          }}
        >
          DX 60 &amp; DX 100
        </h1>
        <p
          style={{
            fontSize: "16px",
            color: "#9E9E9E",
            marginBottom: "20px",
            fontWeight: 500,
          }}
        >
          Variants: DX 60 / DX 100
        </p>
        <p
          style={{
            fontSize: "14px",
            lineHeight: "1.6",
            color: "#666",
            fontWeight: 400,
          }}
        >
          To fulfill meet the need of industry for smaller component Jyoti offers
          DX 60/ DX 100 from DX series. They offer perfect blend of precise, power
          and perfect automation. The Monoblock slant bed structure permits higher
          dynamics and greater vibration damping resulting in high precision,
          metal cutting capacity and tool life. Linear tooling arrangement provides
          benefits of reduced cycle time by elimination of indexing time.
          Productivity enhancement can be possible with integration of Bar Feeder
          and Gantry loading options. These machines find its wide successful
          application for small sized disc type components.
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
        <div style={{
           width: "447px",
          height: "342px",
           border: "1px solid #ccc",
            borderRadius: "10px",
        }}>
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

export default ProductInformation;
