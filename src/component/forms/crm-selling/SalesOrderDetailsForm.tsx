// src/component/forms/salesOrder/SalesOrderDetailsForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Checkbox, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_SALES_ORDER_PRODUCTS, DUMMY_SALES_ORDER_TAXES_CHARGES } from '@/dummyData';
import { SalesOrderProductColumns } from '@/component/columns/crm-selling/SalesOrderProductColumns';
import { SalesOrderSalesTaxesAndChargesColumns } from '@/component/columns/crm-selling/SalesOrderSalesTaxesAndChargesColumns';
import Datepicker from '@/component/commons/commondatepicker/datepicker';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

const { Title } = Typography;

interface SalesOrderDetailsFormProps {
    form: any; // Ant Design form instance
}

const SalesOrderDetailsForm: React.FC<SalesOrderDetailsFormProps> = ({ form }) => {
    const [itemsData, setItemsData] = useState<any[]>([]);
    const [taxesAndChargesData, setTaxesAndChargesData] = useState<any[]>([]);

    useEffect(() => {
        // Initialize table data from form if values exist, otherwise use dummy
        setItemsData(form.getFieldValue('items') || DUMMY_SALES_ORDER_PRODUCTS);
        setTaxesAndChargesData(form.getFieldValue('taxesAndCharges') || DUMMY_SALES_ORDER_TAXES_CHARGES);
    }, [form]);

    // Generic handlers for tables within this form
    const handleAddRow = (type: 'items' | 'taxesAndCharges') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'items') {
            currentData = itemsData;
            setData = setItemsData;
            formFieldName = 'items';
            newRow = { key: `SOP${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, itemCode: '', deliveryDate: null, quantity: 0, rate: 0, amount: 0 };
        } else {
            currentData = taxesAndChargesData;
            setData = setTaxesAndChargesData;
            formFieldName = 'taxesAndCharges';
            newRow = { key: `SOTC${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, type: '', accountHead: '', taxRate: 0, amount: 0, total: 0 };
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    const handleSaveInlineEdit = (type: 'items' | 'taxesAndCharges') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                if (type === 'items') { currentData = itemsData; setData = setItemsData; formFieldName = 'items'; }
                else { currentData = taxesAndChargesData; setData = setTaxesAndChargesData; formFieldName = 'taxesAndCharges'; }

                const updatedData = currentData.map((row: any) =>
                    row.key === updatedRecord.key ? updatedRecord : row
                );
                setData(updatedData);
                form.setFieldsValue({ [formFieldName]: updatedData });
                message.success(`Row saved successfully in ${type}!`);
                resolve();
            }, 300);
        });
    };

    const handleRemoveRow = (type: 'items' | 'taxesAndCharges') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'items') { currentData = itemsData; setData = setItemsData; formFieldName = 'items'; }
        else { currentData = taxesAndChargesData; setData = setTaxesAndChargesData; formFieldName = 'taxesAndCharges'; }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Basic Information</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <InputBox label="Series " name="series" inputPlaceholder="Enter Series" rules={[{ required: true, message: 'Series is required!' }]} />
                <Datepicker label="Date " name="date" placeholder="Select Date" required />
                <InputBox label="Customer's Purchase Order" name="customerPurchaseOrder" inputPlaceholder="Enter Customer's Purchase Order" />
                <InputBox label="Customer " name="customer" inputPlaceholder="Enter Customer" rules={[{ required: true, message: 'Customer is required!' }]} />
                <Datepicker label="Delivery Date" name="deliveryDate" placeholder="Select Delivery Date" />
                <SelectBox
                    valueField='value'
                    keyField='label'
                    label="Order Type "
                    name="orderType"
                    selectOptions={commonOptions.filter(opt => ['Sales', 'Maintenance', 'Service'].includes(opt.label))}
                    selectPlaceholder="Select Order Type"
                    rules={[{ required: true, message: 'Order Type is required!' }]}
                />
            </div>

            <Title level={4} className="mt-8 mb-4">Accounting Dimensions</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Cost Center" name="costCenter" inputPlaceholder="Enter Cost Center" />
                <InputBox label="Project" name="project" inputPlaceholder="Enter Project" />
            </div>

            <Title level={4} className="mt-8 mb-4">Currency & Price List</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox
                    valueField='value'
                    keyField='label'
                    label="Currency "
                    name="currency"
                    selectOptions={commonOptions.filter(opt => ['INR', 'USD', 'EUR'].includes(opt.label))}
                    selectPlaceholder="Select Currency"
                    rules={[{ required: true, message: 'Currency is required!' }]}
                />
                <SelectBox
                    valueField='value'
                    keyField='label'
                    label="Price List "
                    name="priceList"
                    selectOptions={commonOptions.filter(opt => ['Standard Selling', 'Wholesale Selling'].includes(opt.label))}
                    selectPlaceholder="Select Price List"
                    rules={[{ required: true, message: 'Price List is required!' }]}
                />
                <Form.Item name="ignorePricingRule" valuePropName="checked" className="col-span-full">
                    <Checkbox>Ignore Pricing Rule</Checkbox>
                </Form.Item>
                <InputBox label="Exchange Rate" name="exchangeRate" inputPlaceholder="Enter Exchange Rate" validateAsNumber={true} min={0} />
            </div>

            <Title level={4} className="mt-8 mb-4">Items</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4 mb-8">
                <InputBox label="Scan Barcode" name="scanBarcode" inputPlaceholder="Scan Barcode" />
                <InputBox label="Set Source Warehouse" name="setSourceWarehouse" inputPlaceholder="Set Source Warehouse" />
            </div>
            <CommonTableComponent
                columns={SalesOrderProductColumns(handleRemoveRow('items'))}
                data={itemsData}
                allowInlineEdit
                allowRowSelect={true}
                onSaveInlineEdit={handleSaveInlineEdit('items')}
            // pagination={false}
            // rowKey="key"
            />
            <div className="flex justify-between items-center mt-4">
                <div>
                    <Button type="dashed" onClick={() => handleAddRow('items')} icon={<PlusOutlined />}>
                        Add Row
                    </Button>
                    {/* {/ <Button type="dashed" className="ml-2">Add Multiple</Button > /} */}
                </div>
                <div className="flex items-center gap-4">
                    <InputBox label="Total Qty." name="totalQty" inputPlaceholder="Total Qty." disabled />
                    <InputBox label="Total INR" name="totalInr" inputPlaceholder="Total INR" disabled />
                </div>
            </div>

            <Title level={4} className="mt-8 mb-4">Taxes</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox keyField='value' valueField='value' label="Tax Category" name="taxCategory" selectOptions={commonOptions.filter(opt => ['Standard', 'Exempt'].includes(opt.label))} selectPlaceholder="Select Category" />
                <InputBox label="Shipping Rule" name="shippingRule" inputPlaceholder="Enter Shipping Rule" />
                <InputBox label="Incoterm" name="incoterm" inputPlaceholder="Enter Incoterm" />
                <SelectBox keyField='value' valueField='value' label="Sales Taxes and Charges Template" name="salesTaxesAndChargesTemplate" selectOptions={commonOptions.filter(opt => ['Standard Sales', 'Discounted Sales'].includes(opt.label))} selectPlaceholder="Select Template" />
            </div>

            <Title level={5} className="mt-4 mb-4">Sales taxes and Charges</Title>
            <CommonTableComponent
                columns={SalesOrderSalesTaxesAndChargesColumns(handleRemoveRow('taxesAndCharges'))}
                data={taxesAndChargesData}
                allowInlineEdit
                allowRowSelect={true}
                onSaveInlineEdit={handleSaveInlineEdit('taxesAndCharges')}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('taxesAndCharges')} icon={<PlusOutlined />} className="mt-4">
                Add Row
            </Button>


            <Title level={4} className="mt-8 mb-4">Totals</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Total Taxes and Charges (INR)" name="totalTaxesAndCharges" inputPlaceholder="Total Taxes and Charges (INR)" disabled />
                <InputBox label="Grand Total (INR)" name="grandTotal" inputPlaceholder="Grand Total (INR)" disabled />
                <InputBox label="Rounding Adjustment (INR)" name="roundingAdjustment" inputPlaceholder="Rounding Adjustment (INR)" disabled />
                <InputBox label="Rounded Total (INR)" name="roundedTotal" inputPlaceholder="Rounded Total (INR)" disabled />
                <InputBox label="Advance Paid" name="advancePaid" inputPlaceholder="Advance Paid" disabled />
                <Form.Item name="disableRoundedTotal" valuePropName="checked">
                    <Checkbox>Disable Rounded Total</Checkbox>
                </Form.Item>
            </div>


            <Title level={4} className="mt-8 mb-4">Additional Discount</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox keyField='label' valueField='value' label="Apply Additional Discount On" name="applyAdditionalDiscountOn" selectOptions={commonOptions.filter(opt => ['Grand Total', 'Net Total'].includes(opt.label))} selectPlaceholder="Select Option" />
                <InputBox label="Additional Discount Percentage" name="additionalDiscountPercentage" inputPlaceholder="Enter Percentage" validateAsNumber={true} min={0} max={100} />
                <InputBox label="Additional Discount Amount (INR)" name="additionalDiscountAmount" inputPlaceholder="Enter Amount" validateAsNumber={true} min={0} />
                <InputBox label="Coupon Code" name="couponCode" inputPlaceholder="Enter Coupon Code" />
                <InputBox label="Referral Sales Partner" name="referralSalesPartner" inputPlaceholder="Enter Referral Sales Partner" />
            </div>
        </div>
    );
};

export default SalesOrderDetailsForm;