// src/component/forms/ItemSeriesDetailsForm.tsx
import React from "react";
import { Form, Typography, Skeleton } from "antd/es";
import InputBox from "@/component/commons/commonInput/Input";

const { Title } = Typography;

interface ItemSeriesDetailsFormProps {
  form: any; // Ant Design form instance
  disabled: boolean;
}

const ItemSeriesDetailsForm: React.FC<ItemSeriesDetailsFormProps> = ({
  form,
  disabled,
}) => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>

          <InputBox
            disabled={disabled}
            label="Family Name"
            name="name"
            inputPlaceholder="Enter item Family name"
            required
            max={100}
          />
          <InputBox
            disabled={disabled}
            label="Series Name"
            name="name"
            inputPlaceholder="Enter item Series name"
            required
            max={100}
          />
          {/* <InputBox
            inputPlaceholder="Enter Series Specification Category"
            rows={4}
            autoSize={{ minRows: 4, maxRows: 6 }}
            label="Series Specification Category"
            name="category"
            max={500}
          />
           <InputBox
            disabled={disabled}
            label="Series Specification Family"
            name="family"
            inputPlaceholder="Enter Series Specification Family"
            required
            max={100}
          />
          <InputBox
            inputPlaceholder="Select Specifications"
            rows={4}
            autoSize={{ minRows: 4, maxRows: 6 }}
            label="Select Specifications"
            name="specifications"
            max={500}
          /> */}
          <InputBox
            inputPlaceholder="Enter description"
            rows={4}
            autoSize={{ minRows: 4, maxRows: 6 }}
            isTextArea
            label="Description"
            name="description"
            max={500}
          />
        </Skeleton>
      </div>
      
    </div>
  );
};

export default ItemSeriesDetailsForm;
