// src/component/forms/ContractTemplateDetailsForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Button, Checkbox, message } from 'antd/es';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent'; // Import CommonTableComponent
import { PlusOutlined } from '@ant-design/icons'; // For add row button
// Ensure DUMMY_TEMPLATE_FULFILLMENT_TERMS is imported from '@/dummyData'
import { DUMMY_TEMPLATE_FULFILLMENT_TERMS } from '@/dummyData';
import InputBox from '@/component/commons/commonInput/Input';
import { TemplateFulfillmentTermsColumns } from '@/component/columns/crm-selling/ContractTemplateColumns';
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';

const { Title } = Typography;

interface ContractTemplateDetailsFormProps {
    form: any; // Ant Design form instance
}

const ContractTemplateDetailsForm: React.FC<ContractTemplateDetailsFormProps> = ({ form }) => {
    const [requiresFulfillment, setRequiresFulfillment] = useState(false);

    const [fulfillmentTermsData, setFulfillmentTermsData] = useState<any[]>([]); // Initialize as empty array

    const [selectedKeys, setSelectedKeys] = useState<Record<string, React.Key[]>>({
        fulfillmentKey: [], // Using 'fulfillmentKey' as per your example
    });

    useEffect(() => {
        // When form data , set the initial state for requiresFulfillment
        const initialRequiresFulfillment = form.getFieldValue('requiresFulfillment') || false;
        setRequiresFulfillment(initialRequiresFulfillment);

        const initialFulfillmentTerms = form.getFieldValue('fulfillmentTerms') || DUMMY_TEMPLATE_FULFILLMENT_TERMS; // Use DUMMY data if none from form
        setFulfillmentTermsData(initialFulfillmentTerms);
    }, [form]);


    const handleRowSelect = (type: 'fulfillmentKey') => (keys: React.Key[]) => {
        setSelectedKeys(prev => ({ ...prev, [type]: keys }));
    };

    const handleAddRow = (type: 'fulfillmentKey') => {
        if (type === 'fulfillmentKey') {
            const newKey = `TFT${fulfillmentTermsData.length + 1}-${Date.now()}`; // Unique key
            const newRow = {
                key: newKey,
                no: fulfillmentTermsData.length + 1, // Simple sequential number
                fulfilled: false, // Default value for new row
                notes: '',        // Default value for new row
            };
            const updatedData = [...fulfillmentTermsData, newRow];
            setFulfillmentTermsData(updatedData);
            form.setFieldsValue({ fulfillmentTerms: updatedData }); // Update form field as well
            message.success('New fulfillment term row added!');
        }
    };

    const handleSaveInlineEdit = (type: 'fulfillmentKey') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                if (type === 'fulfillmentKey') {
                    const updatedData = fulfillmentTermsData.map((row: any) =>
                        row.key === updatedRecord.key ? updatedRecord : row
                    );
                    setFulfillmentTermsData(updatedData);
                    form.setFieldsValue({ fulfillmentTerms: updatedData }); // Update form field as well
                    message.success(`Fulfillment term ${updatedRecord.no || updatedRecord.key} saved successfully!`);
                }
                resolve();
            }, 300);
        });
    };

    // Handler for removing a row from the fulfillment terms table
    const handleRemoveRow = (indexToRemove: number) => {
        const updatedData = fulfillmentTermsData.filter((_, index) => index !== indexToRemove);
        setFulfillmentTermsData(updatedData);
        form.setFieldsValue({ fulfillmentTerms: updatedData }); // Update form field as well
        message.info('Fulfillment term row removed!');
    };

    // Handler for the checkbox change to update requiresFulfillment state and form data
    const handleRequiresFulfillmentChange = (e: any) => {
        const isChecked = e.target.checked;
        setRequiresFulfillment(isChecked);
        form.setFieldsValue({ requiresFulfillment: isChecked }); // Update form field

        // If 'Requires Fulfillment' is unchecked, clear the table data from state and form
        if (!isChecked) {
            setFulfillmentTermsData([]);
            form.setFieldsValue({ fulfillmentTerms: [] });
        } else {
            // If checked, you might want to re-populate with dummy data or keep it empty
            // For now, let's re-populate with dummy data for demonstration if it was empty
            if (fulfillmentTermsData.length === 0 && DUMMY_TEMPLATE_FULFILLMENT_TERMS.length > 0) {
                setFulfillmentTermsData(DUMMY_TEMPLATE_FULFILLMENT_TERMS);
                form.setFieldsValue({ fulfillmentTerms: DUMMY_TEMPLATE_FULFILLMENT_TERMS });
            }
        }
    };


    return (
        <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Title"
                        name="title"
                        inputPlaceholder="Enter Title"
                        rules={[{ required: true, message: 'Title is required!' }]}
                        max={250}
                    />
                </Skeleton>
            </div>

            <Title level={4} className="mt-4 mb-4">Contract Terms & Conditions</Title>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Form.Item name="contractTerms" label="">
                        <CKEditorField
                            name="contractTerms"
                            placeholder="Enter contract terms and conditions..."
                            height="400px"
                            required={true}
                            rules={[{ required: true, message: 'Contract Terms & Conditions are required!' }]}
                        />
                    </Form.Item>
                </Skeleton>
            </div>

            <Title level={4} className=" mb-4">Fulfillment Settings</Title>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Form.Item name="requiresFulfillment" valuePropName="checked" className="col-span-full">
                        <Checkbox onChange={handleRequiresFulfillmentChange}>
                            Requires Fulfillment
                        </Checkbox>
                    </Form.Item>
                </Skeleton>
            </div>

            {requiresFulfillment && (
                <>
                    <Title level={5} className=" mb-4">Fulfillment Terms</Title>
                    <CommonTableComponent
                        columns={TemplateFulfillmentTermsColumns()} // Pass handleRemoveRow to columns
                        data={fulfillmentTermsData} // Use local state for data
                        allowInlineEdit
                        onSaveInlineEdit={handleSaveInlineEdit('fulfillmentKey')}
                        allowRowSelect
                        onRowSelect={handleRowSelect('fulfillmentKey')}
                        selectedRowKeys={selectedKeys.fulfillmentKey} // Use 'fulfillmentKey'
                    />
                    <Button
                        type="dashed"
                        onClick={() => handleAddRow('fulfillmentKey')}
                        className="mt-2"
                        icon={<PlusOutlined />}
                    >
                        Add Row
                    </Button>
                </>
            )}
        </div>
    );
};

export default ContractTemplateDetailsForm;