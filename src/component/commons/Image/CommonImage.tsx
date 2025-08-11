// src/component/commons/CommonImageComponent.tsx
"use client";
import React, { useState } from "react";
import { Button, Row, Col, Form } from "antd";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { COMMON_TEXTS } from "@/utils/enums";
import { reduxSliceData } from "@/redux/features/reduxData";

interface ImageGridProps {
  data: any;
  onViewProduct?: (item: any) => void;
  selectedRowKeys?: React.Key[];
}

const CommonImageComponent: React.FC<ImageGridProps> = ({
  data,
  onViewProduct,
  selectedRowKeys,
}) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
 const {  currentModule } = useSelector((state: any) => state.reduxData);
   const router = useRouter();

  const view = (id: any, eventType: string) => {
     router.push(`/${currentModule}/${eventType}/${id}`);
     dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
     dispatch(reduxSliceData({ key: 'eventId', data: id }));
  };
  return (
    <Row
      gutter={[40, 50]} 
      justify="start"
      style={{ gap: "40px", margin: "auto" }}
    >
      {data.map((item: any) => (
        <Col key={item.key} style={{ width: 200 }}>
          <div
            style={{
              width: 200,
              height: 246,
              backgroundColor: "#fff",
              borderRadius: "8px",
              boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                backgroundColor: "#e5e5e5",
                height: 150,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                color: "#555",
              }}
            >
              Product Image
            </div>

            <div style={{ padding: "8px 10px", flex: 1 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 12,
                  lineHeight: "16px",
                  marginBottom: 4,
                }}
              >
                {item.productName}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 4,
                }}
              >
                <span style={{ fontSize: 10, color: "#999" }}>
                  {item.productName}
                </span>
                <Button
                  type="primary"
                  size="small"
                  style={{
                    height: 20,
                    fontSize: 10,
                    padding: "0 6px",
                    borderRadius: 4,
                  }}
                  onClick={() => view?.(item.key, COMMON_TEXTS.VIEW)}
                >
                  View Product
                </Button>
              </div>

              <div
                style={{
                  fontSize: 10,
                  color: "#FF6600",
                }}
              >
                Variants: {item.variants}
              </div>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default CommonImageComponent;
