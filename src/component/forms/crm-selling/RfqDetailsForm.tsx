// src/component/forms/rfq/RfqDetailsForm.tsx
import React from 'react';
import { Form, Typography, Upload, Button, DatePicker, InputNumber } from 'antd';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { UploadOutlined } from '@ant-design/icons';
import moment from 'moment'; // For DatePicker default values and formatting
import { commonOptions } from '@/utils/constant'; // Assuming options for Opportunity ID, Item Code, Status, Payment Terms
import Datepicker from '@/component/commons/commondatepicker/datepicker';

const { Title } = Typography;
// const { TextArea } = InputBox;

interface RfqDetailsFormProps {
    form: any; // Ant Design form instance
    disabled: boolean
}

const RfqDetailsForm: React.FC<RfqDetailsFormProps> = ({ form, disabled }) => {
    // Dummy file list for Upload component
    const dummyFileList = [
        {
            uid: '-1',
            name: 'example.pdf',
            status: 'done',
            url: 'http://www.africau.edu/images/default/sample.pdf',
        },
    ];

    const normFile = (e: any) => {
        if (Array.isArray(e)) {
            return e;
        }
        return e?.fileList;
    };

    return (
        <div className="p-4">
            <div className="grid grid-cols-3 md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="RFQ ID" name="rfqId" inputPlaceholder="Auto-Generated" disabled />
                <SelectBox keyField='key' valueField='label' label="Opportunity ID " name="opportunityId" selectOptions={commonOptions.filter(opt => ['OP_2025_01', 'OP_2025_02'].includes(opt.label))} selectPlaceholder="Select Opportunity ID" rules={[{ required: true, message: 'Opportunity ID is required!' }]} />
                <SelectBox keyField='key' valueField='label' label="Item Code " name="itemCode" selectOptions={commonOptions.filter(opt => ['SR-IS01-001', 'CR-BC02-005'].includes(opt.label))} selectPlaceholder="Select Item Code" rules={[{ required: true, message: 'Item Code is required!' }]} />

                {/* <Form.Item label="Delivery Scheduled " name="deliveryScheduled" rules={[{ required: true, message: 'Delivery Scheduled date is required!' }]}>
                    <DatePicker className="w-full" format="YYYY-MM-DD" />
                </Form.Item> */}
                <Datepicker
                    label="Delivery Scheduled"
                    name="deliveryScheduled"
                    required={false}
                    showTime={false}
                    format="DD-MMM-YYYY"
                    placeholder="Select delivery scheduled date"
                />

                <Form.Item label="Quotation Validity (Days) " name="quotationValidityDays" rules={[{ required: true, message: 'Quotation Validity is required!' }]}>
                    <InputNumber min={0} className="w-full" placeholder="Enter Validity Days" />
                </Form.Item>

                <SelectBox
                    keyField='value'
                    valueField='label'
                    label="Status " name="status" selectOptions={commonOptions.filter(opt => ['Accepted', 'Hold', 'Rejected', 'In Review'].includes(opt.label))} selectPlaceholder="Select Status" rules={[{ required: true, message: 'Status is required!' }]} />

                {/* <Form.Item label="Quote submission date " name="quoteSubmissionDate" rules={[{ required: true, message: 'Quote submission date is required!' }]}>
                    <DatePicker className="w-full" format="YYYY-MM-DD" />
                </Form.Item> */}
                <Datepicker
                    label="Quote submission date"
                    name="quoteSubmissionDate"
                    required={false}
                    showTime={false}
                    format="DD-MMM-YYYY"
                    placeholder="Select quote submission date"
                />
                <InputBox
                    label="Requested Quantity"
                    name="requestedQuantity"
                    required
                    inputPlaceholder="Enter Requested Quantity"
                    validateAsNumber={false}
                    validateAsString={false}
                    max={5}
                    rules={[
                        {
                            pattern: /^[0-9]*$/,
                            message: 'Only numeric characters are allowed',
                        },
                    ]}
                />
                {/* 
                <Form.Item label="Trial lot cost (INR)" name="trialLotCost">
                    <InputNumber
                        min={0}
                        formatter={value => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                        // parser={value => value ? parseFloat(value.replace(/₹\s?|(,*)/g, '')) : 0}
                        className="w-full"
                        placeholder="Enter Trial Lot Cost"
                    />
                </Form.Item> */}
                <InputBox
                    label="Trial Lot Cost"
                    name="trialLotCost"
                    required
                    inputPlaceholder="Enter Trial lost Cost"
                    validateAsNumber={false}
                    validateAsString={false}
                    max={5}
                    rules={[
                        {
                            pattern: /^[0-9]*$/,
                            message: 'Only numeric characters are allowed',
                        },
                    ]}
                />

                <InputBox isTextArea label="Payment terms" name="paymentTerms" inputPlaceholder="Enter Payment Terms" rows={3} autoSize={{ minRows: 3, maxRows: 5 }} className="col-span-full" />
                <InputBox
                    label="Total Cost"
                    name="totalCost"
                    required
                    inputPlaceholder="Enter Total Cost"
                    validateAsNumber={false}
                    validateAsString={false}
                    max={5}
                    rules={[
                        {
                            pattern: /^[0-9]*$/,
                            message: 'Only numeric characters are allowed',
                        },
                    ]}
                />




                <Form.Item label="Documents" name="documents" valuePropName="fileList" getValueFromEvent={normFile} className="col-span-full">
                    <Upload name="files" action="/upload.do" listType="text" defaultFileList={dummyFileList}>
                        <Button icon={<UploadOutlined />}>Click to Upload</Button>
                    </Upload>
                </Form.Item>
            </div>
        </div >
    );
};

export default RfqDetailsForm;