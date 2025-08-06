import React from 'react';
import { Form, Typography, Skeleton, Switch, Button } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

const { Title } = Typography;

interface ItemMasterFormProps {
  form: any;
  disabled: boolean;
}

const ItemMasterForm: React.FC<ItemMasterFormProps> = ({ form, disabled }) => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-3 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          {/* Column 1 */}
          <InputBox
            disabled={true} // Auto-Generated
            label="Item Code"
            name="itemCode"
            inputPlaceholder="Auto Generated"
          />
          <SelectBox
            disabled={disabled}
            label="Item Source"
            name="itemSource"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Purchase', label: 'Purchase' },
              { value: 'Job Work', label: 'Job Work' },
              // Add more options as needed
            ]}
            selectPlaceholder="Select Item Source"
            required
            rules={[{ required: true, message: 'Item Source is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Material Type"
            name="materialType"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Raw Material', label: 'Raw Material' },
              { value: 'Finished Good', label: 'Finished Good' },
              { value: 'Semi-Finished Good', label: 'Semi-Finished Good' },
              // Add more options as needed
            ]}
            selectPlaceholder="Select Material Type"
          />
          <InputBox
            disabled={disabled}
            label="Sales UOM"
            name="salesUOM"
            inputPlaceholder="Sales UOM"
          />
          <InputBox
            disabled={disabled}
            label="Lead Time"
            name="leadTime"
            inputPlaceholder="Lead Time"
          />
          <InputBox
            disabled={disabled}
            label="Discount"
            name="discount"
            inputPlaceholder="Discount"
          />
          <InputBox
            disabled={disabled}
            label="Drawing URL"
            name="drawingURL"
            inputPlaceholder="Drawing URL"
          />
          <Form.Item label="Item Image" name="itemImage">
            <Button disabled={disabled}>+ Upload</Button>
          </Form.Item>

          {/* Column 2 */}
          <InputBox
            disabled={disabled}
            label="Name"
            name="name"
            inputPlaceholder="Name"
            required
            rules={[{ required: true, message: 'Name is required!' }]}
          />
          <InputBox
            disabled={disabled}
            label="Item Series"
            name="itemSeries"
            inputPlaceholder="Item Series"
            required
            rules={[{ required: true, message: 'Item Series is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Item Type"
            name="itemType"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Finished Good', label: 'Finished Good' },
              { value: 'Semi - Finished Good', label: 'Semi - Finished Good' },
              { value: 'Raw Material', label: 'Raw Material' },
              // Add more options as needed
            ]}
            selectPlaceholder="Select Item Type"
          />
          <SelectBox
            disabled={disabled}
            label="Item Category"
            name="itemCategory"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Category A', label: 'Category A' },
              { value: 'Category B', label: 'Category B' },
              // Add more options as needed
            ]}
            selectPlaceholder="Select Item Category"
            required
            rules={[{ required: true, message: 'Item Category is required!' }]}
          />
          <InputBox
            disabled={disabled}
            label="Shelf Life"
            name="shelfLife"
            inputPlaceholder="Shelf Life"
          />
          <InputBox
            disabled={disabled}
            label="Sales Description"
            name="salesDescription"
            inputPlaceholder="Sales Description"
          />
          <InputBox
            disabled={disabled}
            label="Revision Number"
            name="revisionNumber"
            inputPlaceholder="Revision Number"
          />
          <Form.Item name="allowJobWork" valuePropName="checked">
            <Switch disabled={disabled} /> Allow Job Work
          </Form.Item>
          <Form.Item name="allowProcure" valuePropName="checked">
            <Switch disabled={disabled} /> Allow Procure
          </Form.Item>

          {/* Column 3 */}
          <SelectBox
            disabled={disabled}
            label="Item Family"
            name="itemFamily"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'CNC Turning Centers', label: 'CNC Turning Centers' },
              { value: 'CNC Vertical Centers', label: 'CNC Vertical Centers' },
              // Add more options as needed
            ]}
            selectPlaceholder="Select Item Family"
            required
            rules={[{ required: true, message: 'Item Family is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Material Grade"
            name="materialGrade"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'EC-001', label: 'EC-001' },
              { value: 'EX-41G', label: 'EX-41G' },
              // Add more options as needed
            ]}
            selectPlaceholder="Select Material Grade"
            required
            rules={[{ required: true, message: 'Material Grade is required!' }]}
          />
          <SelectBox
            disabled={disabled}
            label="Default UOM"
            name="defaultUOM"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'mm', label: 'mm' },
              { value: 'pieces', label: 'pieces' },
              { value: 'kg', label: 'kg' },
              // Add more options as needed
            ]}
            selectPlaceholder="Select Default UOM"
          />
          <InputBox
            disabled={disabled}
            label="Customer"
            name="customer"
            inputPlaceholder="Customer"
          />
          <InputBox
            disabled={disabled}
            label="HSN Number"
            name="hsnNumber"
            inputPlaceholder="HSN Number"
            required
            rules={[{ required: true, message: 'HSN Number is required!' }]}
          />
          <InputBox
            disabled={disabled}
            label="Minimum Sales Quantity"
            name="minimumSalesQuantity"
            inputPlaceholder="Minimum Sales Quantity"
          />
          <InputBox
            disabled={disabled}
            label="Description"
            name="description"
            isTextArea
            rows={4}
            autoSize={{ minRows: 4, maxRows: 6 }}
            inputPlaceholder="Description"
          />
          <Form.Item name="isCatalogItem" valuePropName="checked">
            <Switch disabled={disabled} /> Is Catalog Item
          </Form.Item>
          <Form.Item name="isSupportItem" valuePropName="checked">
            <Switch disabled={disabled} /> Is Support Item
          </Form.Item>
        </Skeleton>
      </div>
    </div>
  );
};

export default ItemMasterForm;
