// src/component/forms/ContractDetailsForm.tsx
import React, { useState } from 'react';
import { Form, Checkbox, Skeleton, Button, Space, message } from 'antd/es';
import Datepicker from '@/component/commons/commondatepicker/datepicker';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

import { DUMMY_FULFILLMENT_TERMS } from '@/dummyData';
import { commonOptions } from '@/utils/constant'; // For Party Type, Party User, Contract Template, Document Type
import { FulfillmentTermsColumn } from '@/component/columns/crm-selling/FullFillmentTermsColumn';
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';


const ContractDetailsForm: React.FC<any> = () => {
    const [fulfillmentData, setFulfillmentData] = useState(DUMMY_FULFILLMENT_TERMS);
    const [requiresFulfillment, setRequiresFulfillment] = useState(false);
    const [selectedFulfillmentKeys, setSelectedFulfillmentKeys] = useState<React.Key[]>([]);

    const handleAddRow = () => {
        const newKey = `FT${fulfillmentData.length + 1}`;
        const newRow = {
            key: newKey,
            no: fulfillmentData.length + 1,
            fulfilled: false,
            requirement: '',
            notes: '',
        };
        setFulfillmentData([...fulfillmentData, newRow]);
    };

    const handleFulfillmentRowSelect = (selectedRowKeys: React.Key[]) => {
        setSelectedFulfillmentKeys(selectedRowKeys);
    };

    // This function will be called when an inline edit is saved on the Fulfillment Terms table
    const handleSaveFulfillmentInlineEdit = async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                setFulfillmentData(prevData =>
                    prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
                );
                message.success(`Fulfillment term ${updatedRecord.no} saved successfully!`);
                resolve();
            }, 300);
        });
    };

    return (
        <>
            <div className="grid grid-cols-4 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <SelectBox
                        label="Party Type"
                        name="partyType"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions.filter(opt => ['Company', 'Individual'].includes(opt.label))} // Example: Company, Individual
                        selectPlaceholder="Select party type"
                        rules={[{ required: true, message: 'Party Type is required!' }]}
                    />
                    <SelectBox
                        label="Party Name"
                        name="partyName"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: List of companies/individuals
                        selectPlaceholder="Select party name"
                        rules={[{ required: true, message: 'Party Name is required!' }]}
                    />
                    <SelectBox
                        label="Party User"
                        name="partyUser"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: List of users
                        selectPlaceholder="Select party user"
                        required={false}
                    />
                </Skeleton>
            </div>

            <h2 className='form-title mt-6'>Contract Period</h2>
            <div className="grid grid-cols-4 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Datepicker
                        label="Start Date"
                        name="startDate"
                        required={false}
                        showTime={false}
                        format="DD-MMM-YYYY"
                        placeholder="Select start date"
                    />
                    <Datepicker
                        label="End Date"
                        name="endDate"
                        required={false}
                        showTime={false}
                        format="DD-MMM-YYYY"
                        placeholder="Select end date"
                    />
                </Skeleton>
            </div>

            <h2 className='form-title mt-6'>Contract Details</h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <SelectBox
                        label="Contract Template"
                        name="contractTemplate"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: Standard Contract, Service Agreement
                        selectPlaceholder="Select contract template"
                        required={false}
                    />
                    {/* Using the provided CKEditorField component */}
                    <CKEditorField
                        label="Contract Terms"
                        name="contractTerms"
                        required={true}
                        height="400px" // Adjust height as needed
                        rules={[{ required: true, message: 'Contract Terms are required!' }]}
                    />
                </Skeleton>
            </div>

            <h2 className='form-title mt-4'>Fulfillment Details</h2>
            <div className="grid grid-cols-4 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Form.Item name="requiresFulfillment" valuePropName="checked" className="col-span-4">
                        <Checkbox onChange={(e) => setRequiresFulfillment(e.target.checked)}>
                            Requires Fulfillment
                        </Checkbox>
                    </Form.Item>
                    {requiresFulfillment && (
                        <Datepicker
                            name="fulfillmentDeadline"
                            required={false}
                            showTime={false}
                            format="DD-MMM-YYYY"
                            placeholder="Select deadline"
                        />
                    )}
                </Skeleton>
            </div>
            {requiresFulfillment && (
                <div className="mt-2">
                    <h3 className='form-title'>Fulfillment Terms</h3>
                    <CommonTableComponent
                        columns={FulfillmentTermsColumn(true)} // Pass true to enable inline editing appearance for table fields
                        data={fulfillmentData}
                        allowInlineEdit={true} // Enable inline editing for the table
                        onSaveInlineEdit={handleSaveFulfillmentInlineEdit}
                        allowRowSelect={true}
                        onRowSelect={handleFulfillmentRowSelect}
                        selectedRowKeys={selectedFulfillmentKeys}
                    // addText="Add Row"
                    />
                    <Button type="dashed" onClick={handleAddRow} className="mt-2">
                        Add Row
                    </Button>
                </div>
            )}

            <h2 className='form-title mt-6'>Authorised By</h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        isTextArea
                        label="Signee (Company)"
                        name="signeeCompany"
                        inputPlaceholder="Enter signee/company details"
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        validateAsNumber={false}
                        validateAsString={false}
                        max={1000}
                    />
                </Skeleton>
            </div>

            <h2 className='form-title mt-6'>References</h2>
            <div className="grid grid-cols-4 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <SelectBox
                        label="Document Type"
                        name="documentType"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions.filter(opt => ['Quotation', 'Project', 'Sales Order', 'Purchase Order'].includes(opt.label))} // Example options
                        selectPlaceholder="Select document type"
                    />
                    <InputBox
                        label="Document Name"
                        name="documentName"
                        inputPlaceholder="Enter document name"
                        max={100}
                    />
                </Skeleton>
            </div>
        </>
    );
};

export default ContractDetailsForm;