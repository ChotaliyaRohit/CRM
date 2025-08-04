// src/component/forms/rfq/RfqDetailsForm.tsx
import React, { useState } from 'react';
import { Form, Typography, Upload, Button, InputNumber, message } from 'antd/es'; // Import message for success/error
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import Datepicker from '@/component/commons/commondatepicker/datepicker';
import { UploadOutlined } from '@ant-design/icons';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface RfqDetailsFormProps {
    form: any; // Ant Design form instance
    disabled: boolean;
}

const RfqDetailsForm: React.FC<RfqDetailsFormProps> = ({ form }) => {
    // Initialize fileList as an empty array, or with pre-existing files if applicable
    const [fileList, setFileList] = useState<any[]>([]); // Use any[] for the file list
    // If importFileData is meant to store all file data, it should also be an array
    const [importFileData, setImportFileData] = useState<any[]>([]); // Change to array if it holds multiple files
    const [loading, setLoading] = useState(false); // This seems to relate to an external upload process, keep as is for now

    const UploadProps = {
        // Correctly handle the fileList from the onChange event for multiple files
        onChange: ({ file, fileList: newFileListFromEvent }: any) => {
            // newFileListFromEvent is the updated list of files managed by Ant Design Upload
            setFileList(newFileListFromEvent);

            // If importFileData needs to contain the originFileObj for all files:
            const originFiles = newFileListFromEvent.map((f: any) => f.originFileObj);
            setImportFileData(originFiles);

            // Update form field with the new fileList
            form.setFieldsValue({ fileUpload: newFileListFromEvent });

            // Optional: Handle status messages for individual files
            if (file.status === 'done') {
                message.success(`${file.name} uploaded successfully.`);
            } else if (file.status === 'error') {
                message.error(`${file.name} upload failed.`);
            }
        },
        fileList: fileList, // Ensure this points to the state
        maxCount: 5, // Remove this line to allow multiple files
        multiple: true, // Add this prop to explicitly enable multiple file selection
        onRemove: (file: any) => {
            // Logic to remove a file from the list
            const newFileList = fileList.filter(item => item.uid !== file.uid);
            setFileList(newFileList);
            setImportFileData(newFileList.map((f: any) => f.originFileObj)); // Update importFileData
            form.setFieldsValue({ fileUpload: newFileList });
            message.info(`${file.name} removed.`);
            return true; // Allow Ant Design to remove it visually
        },
        // 'action' or 'customRequest' will handle the actual upload to the server
        // For now, using 'beforeUpload={() => false}' means files won't be sent automatically
        // You'll need a button click or form submission to trigger the actual upload logic
    };

    return (
        <div className="p-4">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox
                    keyField='key'
                    valueField='label'
                    label="Opportunity ID"
                    name="opportunityId"
                    selectOptions={commonOptions.filter(opt => ['OP_2025_01', 'OP_2025_02'].includes(opt.label))}
                    selectPlaceholder="Select Opportunity ID"
                    rules={[{ required: true, message: 'Opportunity ID is required!' }]}
                />

                <InputBox
                    label="Customer Name"
                    name="customerName"
                    inputPlaceholder="Enter Customer Name"
                    disabled
                />

                <SelectBox
                    keyField='key'
                    valueField='label'
                    label="Item Code"
                    name="itemCode"
                    selectOptions={commonOptions.filter(opt => ['SR-IS01-001', 'CR-BC02-005'].includes(opt.label))}
                    selectPlaceholder="Select Item Code"
                    rules={[{ required: true, message: 'Item Code is required!' }]}
                />

                <InputBox
                    label="Quantity"
                    name="quantity"
                    inputPlaceholder=""
                    rules={[
                        { required: true, message: 'Quantity is required!' },
                        { pattern: /^[0-9]*$/, message: 'Only numeric characters are allowed' },
                    ]}
                />

                <InputBox
                    label="Quotation Validity (Days)"
                    name="quotationValidityDays"
                    inputPlaceholder=""
                    rules={[
                        { required: true, message: 'Quotation Validity is required!' },
                        { pattern: /^[0-9]*$/, message: 'Only numeric characters are allowed' },
                    ]}
                />

                <Datepicker
                    label="Delivery Schedule"
                    name="deliverySchedule"
                    required={true}
                    showTime={false}
                    format="DD-MMM-YYYY"
                    placeholder=""
                />

                <Datepicker
                    label="Quote Submission Date"
                    name="quoteSubmissionDate"
                    required={true}
                    showTime={false}
                    format="DD-MMM-YYYY"
                    placeholder=""
                />

                <SelectBox
                    keyField='value'
                    valueField='label'
                    label="Status"
                    name="status"
                    selectOptions={commonOptions.filter(opt => ['Accepted', 'Hold', 'Rejected', 'In Review'].includes(opt.label))}
                    selectPlaceholder=" Select Status"
                    rules={[{ required: true, message: 'Status is required!' }]}
                />

                <InputBox
                    isTextArea={true}
                    label="Payment Terms"
                    name="paymentTerms"
                    inputPlaceholder=" Enter Payment Terms"
                    rows={3}
                    autoSize={{ minRows: 3, maxRows: 5 }}
                />

                <InputBox
                    label="Trial Lot Cost(INR)"
                    name="trialLotCost"
                    inputPlaceholder="Enter Trial lost Cost"
                    rules={[
                        { pattern: /^[0-9]*$/, message: 'Only numeric characters are allowed' },
                    ]}
                />

                <InputBox
                    label="Total Cost(INR)"
                    name="totalCost"
                    inputPlaceholder="Enter Total Cost"
                    rules={[
                        { required: true, message: 'Total Cost is required!' },
                        { pattern: /^[0-9]*$/, message: 'Only numeric characters are allowed' },
                    ]}
                />

                <Form.Item
                    name="fileUpload"
                    label="Upload Documents"
                    valuePropName="fileList"
                    getValueFromEvent={(e) => e.fileList}
                    rules={[{ required: false, message: 'Please upload at least one file!' }]} // Changed to false for flexibility
                >
                    <Upload {...UploadProps} beforeUpload={() => false} disabled={loading}>
                        <Button icon={<UploadOutlined />} className='uploads-items'>Click to Upload</Button>
                    </Upload>
                </Form.Item>
            </div>
        </div>
    );
};

export default RfqDetailsForm;