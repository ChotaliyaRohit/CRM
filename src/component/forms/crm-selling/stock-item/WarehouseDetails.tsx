import React, { useEffect } from 'react'; // Added useEffect
import { Form, Typography, Skeleton, Switch, Button } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';

const { Title } = Typography;

interface WarehouseDetailsFormProps {
  form: any;
  disabled: boolean;
}

const WarehouseDetailsForm: React.FC<WarehouseDetailsFormProps> = ({ form, disabled }) => {
  // Moved useEffect here, before the return statement
  useEffect(() => {
    // Accessing fields from the form instance to check its length
    const warehouseDetails = form.getFieldValue('warehouseDetails');
    if (!warehouseDetails || warehouseDetails.length === 0 && !disabled) {
      form.setFieldsValue({
        warehouseDetails: [{
          warehouseCode: undefined,
          itemQuantity: undefined,
          maintainStock: undefined,
          minStockQty: undefined,
          maxStockQty: undefined,
          primary: false,
        }],
      });
    }
  }, [form, disabled]); // Depend on form and disabled

  return (
    <div className="p-4">
      <Title level={4}>Warehouse Details</Title>
      <Form.List name="warehouseDetails">
        {(fields, { add, remove }) => {
          return (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div key={key} className="grid grid-cols-6 gap-x-6 gap-y-4 items-end mb-4 border p-4 rounded-lg">
                  <Skeleton active={true} loading={false} className="col-span-full grid grid-cols-6 gap-x-6 gap-y-4">
                    <SelectBox
                      disabled={disabled}
                      label="Warehouse Code"
                      name={[name, 'warehouseCode']}
                      keyField="value"
                      valueField="label"
                      selectOptions={[
                        { value: 'WH001', label: 'WH001' },
                        { value: 'WH002', label: 'WH002' },
                        { value: 'WH003', label: 'WH003' },
                        { value: 'WH004', label: 'WH004' },
                        { value: 'WH005', label: 'WH005' },
                      ]}
                      selectPlaceholder="Select Warehouse"
                      required
                      rules={[{ required: true, message: 'Warehouse Code is required!' }]}
                      {...restField}
                    />
                    <InputBox
                      disabled={disabled}
                      label="Item Quantity"
                      name={[name, 'itemQuantity']}
                      inputPlaceholder="Item Quantity"
                      rules={[
                        {
                          pattern: /^[0-9]*$/,
                          message: 'Only numeric characters are allowed',
                        },
                      ]}
                      required
                      {...restField}
                    />
                    <SelectBox
                      disabled={disabled}
                      label="Maintain Stock"
                      name={[name, 'maintainStock']}
                      keyField="value"
                      valueField="label"
                      selectOptions={[
                        { value: 'Yes', label: 'Yes' },
                        { value: 'No', label: 'No' },
                      ]}
                      selectPlaceholder="Maintain Stock?"
                      required
                      rules={[{ required: true, message: 'Maintain Stock is required!' }]}
                      {...restField}
                    />
                    <InputBox
                      disabled={disabled}
                      label="Min. Stock Qty"
                      name={[name, 'minStockQty']}
                      inputPlaceholder="Min. Stock Qty"
                      rules={[
                        {
                          pattern: /^[0-9]*$/,
                          message: 'Only numeric characters are allowed',
                        },
                      ]}
                      required
                      {...restField}
                    />
                    <InputBox
                      disabled={disabled}
                      label="Max. Stock Qty"
                      name={[name, 'maxStockQty']}
                      inputPlaceholder="Max. Stock Qty"
                      rules={[
                        {
                          pattern: /^[0-9]*$/,
                          message: 'Only numeric characters are allowed',
                        },
                      ]}
                      required
                      {...restField}
                    />
                    <Form.Item
                      {...restField}
                      name={[name, 'primary']}
                      valuePropName="checked"
                      label="Primary"
                      className="flex flex-col justify-end" // Align to bottom
                    >
                      <Switch disabled={disabled} />
                    </Form.Item>
                  </Skeleton>
                  {!disabled && (
                    <MinusCircleOutlined
                      onClick={() => remove(name)}
                      className="text-red-500 cursor-pointer text-xl"
                    />
                  )}
                </div>
              ))}
              {!disabled && (
                <Form.Item>
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    Add More
                  </Button>
                </Form.Item>
              )}
            </>
          );
        }}
      </Form.List>
    </div>
  );
};

export default WarehouseDetailsForm;
