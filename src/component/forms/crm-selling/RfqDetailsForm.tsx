// src/component/forms/rfq/RfqDetailsForm.tsx
import React, { useState } from 'react';
import { Form, Typography, Upload, Button, Input, Radio, Select, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import Datepicker from '@/component/commons/commondatepicker/datepicker';
import { UploadOutlined } from '@ant-design/icons';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;
const { TextArea } = Input;
const { Option } = Select;

interface RfqDetailsFormProps {
    form: any;
    disabled: boolean;
}

const RfqDetailsForm: React.FC<RfqDetailsFormProps> = () => {
    const [fileList, setFileList] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const UploadProps = {
        onChange: ({ file, fileList: newFileListFromEvent }: any) => {
            setFileList(newFileListFromEvent);
            if (file.status === 'done') {
                message.success(`${file.name} uploaded successfully.`);
            } else if (file.status === 'error') {
                message.error(`${file.name} upload failed.`);
            }
        },
        fileList: fileList,
        multiple: true,
        onRemove: (file: any) => {
            const newFileList = fileList.filter(item => item.uid !== file.uid);
            setFileList(newFileList);
            message.info(`${file.name} removed.`);
            return true;
        },
    };

    return (
        <div>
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
                    inputPlaceholder="Automatically fetched after selecting opportunity ID"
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

                <SelectBox
                    keyField='value'
                    valueField='label'
                    label="UOM"
                    name="uom"
                    selectOptions={commonOptions.filter(opt => ['Kg', 'Ton', 'Litre'].includes(opt.label))}
                    selectPlaceholder="Select UOM"
                />

                <InputBox
                    label="Cost"
                    name="cost"
                    inputPlaceholder=""
                />

                <InputBox
                    label="Trial Lot Cost(INR)"
                    name="trialLotCost"
                    inputPlaceholder="Enter Trial lost Cost"
                />

                <InputBox
                    label="Raw Material"
                    name="rawMaterial"
                    inputPlaceholder=""
                />

                <SelectBox
                    keyField='value'
                    valueField='label'
                    label="Material Grade"
                    name="materialGrade"
                    selectOptions={commonOptions.filter(opt => ['Grade A', 'Grade B'].includes(opt.label))}
                    selectPlaceholder="Select Material Grade"
                />

                <Form.Item name="rawMaterialSuppliedBy" label="Raw Material Supplied By">
                    <Radio.Group>
                        <Radio value="customer">Customer</Radio>
                        <Radio value="ourSupplier">Our Supplier</Radio>
                    </Radio.Group>
                </Form.Item>

                <SelectBox
                    keyField='value'
                    valueField='label'
                    label="Currency"
                    name="currency"
                    selectOptions={commonOptions.filter(opt => ['INR', 'USD', 'EUR'].includes(opt.label))}
                    selectPlaceholder="Select Currency"
                />

                <SelectBox
                    keyField='value'
                    valueField='label'
                    label="Return Remaining Material"
                    name="returnRemainingMaterial"
                    selectOptions={[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]}
                    selectPlaceholder="Select Yes/No"
                />

                <SelectBox
                    keyField='value'
                    valueField='label'
                    label="Return Scrap Material"
                    name="returnScrapMaterial"
                    selectOptions={[{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]}
                    selectPlaceholder="Select Yes/No"
                />

                <Form.Item
                    name="documents"
                    label="Documents"
                    valuePropName="fileList"
                    getValueFromEvent={(e) => e.fileList}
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
