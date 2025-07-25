// src/component/forms/quotation/QuotationDetailsForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Checkbox, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_QUOTATION_PRODUCTS, DUMMY_QUOTATION_TAXES_CHARGES } from '@/dummyData';
import { QuotationProductColumns } from '@/component/columns/crm-selling/QuotationProductColumns';
import { QuotationSalesTaxesAndChargesColumns } from '@/component/columns/crm-selling/QuotationSalesTaxesAndChargesColumns';
import Datepicker from '@/component/commons/commondatepicker/datepicker';

const { Title } = Typography;

interface QuotationDetailsFormProps {
    form: any; // Ant Design form instance
}

const QuotationDetailsForm: React.FC<QuotationDetailsFormProps> = ({ form }) => {
    const [itemsData, setItemsData] = useState<any[]>([]);
    const [taxesAndChargesData, setTaxesAndChargesData] = useState<any[]>([]);

    useEffect(() => {
        // Initialize table data from form if values exist, otherwise use dummy
        setItemsData(form.getFieldValue('items') || DUMMY_QUOTATION_PRODUCTS);
        setTaxesAndChargesData(form.getFieldValue('taxesAndCharges') || DUMMY_QUOTATION_TAXES_CHARGES);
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
            newRow = { key: `QP${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, itemCode: '', quantity: 0, rate: 0, amount: 0 };
        } else {
            currentData = taxesAndChargesData;
            setData = setTaxesAndChargesData;
            formFieldName = 'taxesAndCharges';
            newRow = { key: `QTC${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, type: '', accountHead: '', taxRate: 0, amount: 0, total: 0 };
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
            {/* Top Section - Series, Date, Order Type, Quotation To, Customer, Valid Till */}
            <Title level={4} className="mb-4">Basic Information</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <InputBox label="Series " name="series" inputPlaceholder="Enter Series" rules={[{ required: true, message: 'Series is required!' }]} />
                <Datepicker
                    label="Date"
                    name="startDate"
                    required={true}
                    showTime={false} // Allows time selection
                    format="DD-MMM-YYYY"
                    placeholder="Select date"
                />                <SelectBox keyField='value' valueField='label'
                    label="Order Type "
                    name="orderType"
                    selectOptions={commonOptions.filter(opt => ['Sales', 'Service'].includes(opt.label))}
                    selectPlaceholder="Select Order Type"
                    rules={[{ required: true, message: 'Order Type is required!' }]}
                />
                <InputBox label="Quotation To" name="quotationTo" inputPlaceholder="Enter Quotation To" />
                <InputBox label="Customer" name="customer" inputPlaceholder="Enter Customer Name" />
                <Datepicker
                    label="Valid Till" name="validTill" required={true}
                    showTime={false} // Allows time selection
                    format="DD-MMM-YYYY"
                    placeholder="Select date"
                />
            </div>

            {/* Currency and Price List */}
            <Title level={4} className="mt-8 mb-4">Currency and Price List</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox keyField='value' valueField='label'
                    label="Currency"
                    name="currency"
                    selectOptions={commonOptions.filter(opt => ['INR', 'USD', 'EUR'].includes(opt.label))}
                    selectPlaceholder="Select Currency"
                />
                <SelectBox keyField='value' valueField='label'
                    label="Price List "
                    name="priceList"
                    selectOptions={commonOptions.filter(opt => ['Standard Selling', 'Wholesale Selling'].includes(opt.label))}
                    selectPlaceholder="Select Price List"
                    rules={[{ required: true, message: 'Price List is required!' }]}
                />
                <Form.Item name="ignorePricingRule" valuePropName="checked" className="col-span-full">
                    <Checkbox>Ignore Pricing Rule</Checkbox>
                </Form.Item>
            </div>

            {/* Scan Barcode (Optional, typically a button or input with scanner functionality) */}
            <Title level={4} className="mt-4 mb-4">Scan Barcode</Title>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="" name="scanBarcode" inputPlaceholder="Scan Barcode" />
            </div>

            {/* Items Table */}
            <Title level={4} className="mt-8 mb-4">Items</Title>
            <CommonTableComponent
                columns={QuotationProductColumns(handleRemoveRow('items'))}
                data={itemsData}
                allowInlineEdit
                allowRowSelect
                onSaveInlineEdit={handleSaveInlineEdit('items')}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('items')} icon={<PlusOutlined />}>
                Add Row
            </Button>



            {/* Taxes and Charges */}
            <Title level={4} className="mt-8 mb-4">Taxes and Charges</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Total Qty." name="totalQty" inputPlaceholder="Total Qty." disabled />
                <InputBox label="Total INR" name="totalInr" inputPlaceholder="Total INR" disabled />
                <SelectBox keyField='value' valueField='label' label="Tax Category" name="taxCategory" selectOptions={commonOptions.filter(opt => ['Depreciation', 'VAT', 'GST'].includes(opt.label))} selectPlaceholder="Select Category" />
                <InputBox label="Shipping Rule" name="shippingRule" inputPlaceholder="Enter Shipping Rule" />
                <InputBox label="Incoterm" name="incoterm" inputPlaceholder="Enter Incoterm" />
                <SelectBox keyField='value' valueField='label' label="Purchase Taxes and Charges Template" name="purchaseTaxesAndChargesTemplate" selectOptions={commonOptions.filter(opt => ['Standard', 'Custom'].includes(opt.label))} selectPlaceholder="Select Template" />
            </div>

            {/* Sales Taxes and Charges Table */}
            <Title level={5} className="mt-4 mb-4">Sales taxes and Charges</Title>
            <CommonTableComponent
                allowRowSelect

                columns={QuotationSalesTaxesAndChargesColumns(handleRemoveRow('taxesAndCharges'))}
                data={taxesAndChargesData}
                allowInlineEdit
                onSaveInlineEdit={handleSaveInlineEdit('taxesAndCharges')}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('taxesAndCharges')} icon={<PlusOutlined />} className="mt-4">
                Add Row
            </Button>
            <Title level={4} className="mt-8 mb-4">Taxes and Charges</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Total Taxes and Charges (INR)" name="totalTaxesAndCharges" inputPlaceholder="Total Taxes and Charges (INR)" disabled />

                {/* Grand Total Section */}
                <InputBox label="Grand Total (INR)" name="grandTotal" inputPlaceholder="Grand Total (INR)" disabled />
                <InputBox label="Rounding Adjustment (INR)" name="roundingAdjustment" inputPlaceholder="Rounding Adjustment (INR)" disabled />
                <InputBox label="Rounded Total (INR)" name="roundedTotal" inputPlaceholder="Rounded Total (INR)" disabled />
                <Form.Item name="disableRoundedTotal" valuePropName="checked">
                    <Checkbox>Disable Rounded Total</Checkbox>
                </Form.Item>
            </div>
            {/* Additional Discount */}
            <Title level={4} className="mt-4 mb-4">Additional Discount</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox keyField='value' valueField='label' label="Apply Additional Discount On" name="applyAdditionalDiscountOn" selectOptions={commonOptions.filter(opt => ['Grand Total', 'Net Total'].includes(opt.label))} selectPlaceholder="Select Option" />
                <InputBox label="Additional Discount Percentage" name="additionalDiscountPercentage" inputPlaceholder="Enter Percentage" validateAsNumber={true} min={0} max={100} />
                <InputBox label="Additional Discount Amount (INR)" name="additionalDiscountAmount" inputPlaceholder="Enter Amount" validateAsNumber={true} min={0} />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4 mt-4">
                <InputBox label="Coupon Code" name="couponCode" inputPlaceholder="Enter Coupon Code" />
                <InputBox label="Referral Sales Partner" name="referralSalesPartner" inputPlaceholder="Enter Referral Sales Partner" />
            </div>
        </div>
    );
};

export default QuotationDetailsForm;