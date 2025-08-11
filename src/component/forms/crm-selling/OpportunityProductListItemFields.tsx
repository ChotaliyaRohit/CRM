import CKEditorField from "@/component/commons/CKEditor/CKEditorField";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { Form } from "antd/es";

const OpportunityProductListItemFields = () => {
  return (
    <div className="p-5 shadow-md">
      <Form layout="vertical">
        {/* Top Row */}
        <div className="grid grid-cols-2 gap-4">
          <SelectBox
            label="Item Code"
            name="ItemCode"
            keyField="value"
            valueField="label"
            mode={false}
            required={true}
            selectOptions={[
              { value: 'MAT-MR-2025-0001', label: 'Role-1' },
              { value: 'MAT-MR-2025-0002', label: 'Role-2' },
              { value: 'MAT-MR-2025-0003', label: 'Role-3' },
            ]}
            selectPlaceholder="MAT-MR-2025-0001"
          />

          <InputBox
            label="Item Name"
            name="itemName"
            inputPlaceholder="First name"
            validateAsNumber={false}
            validateAsString={false}
            max={20}
          />

          <InputBox
            label="Qty"
            name="Quantity"
            inputPlaceholder="230"
            validateAsNumber={false}
            validateAsString={false}
            max={20}
          />
        </div>

        {/* Description */}
        <div className="mt-6">
          <div className="form-item">
            <CKEditorField
              name="Description"
              label="Description"
              placeholder="Write here..."
            />
          </div>
        </div>
      </Form>
    </div>
  );
};

export default OpportunityProductListItemFields;
