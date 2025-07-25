import React, { useState } from 'react';
import { Form, Checkbox, Typography, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import { commonOptions } from '@/utils/constant';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { DUMMY_EMAIL_IDS, DUMMY_LINK_REFERENCES } from '@/dummyData';
import { emailColumns, linkColumns } from '@/component/columns/crm-selling/ContactColumn';
import SelectBox from '@/component/commons/selectbox/selectbox';


const { Title } = Typography;

interface ContactDetailsFormProps {
    form: any;
}

const ContactDetailsForm: React.FC<ContactDetailsFormProps> = ({ form }) => {
    const [emailData, setEmailData] = useState<any>(DUMMY_EMAIL_IDS);
    const [linkData, setLinkData] = useState<any>(DUMMY_LINK_REFERENCES);
    const [selectedKeys, setSelectedKeys] = useState<Record<string, React.Key[]>>({
        email: [],
        link: [],
    });

    const handleRowSelect = (type: 'email' | 'link') => (keys: React.Key[]) => {
        setSelectedKeys(prev => ({ ...prev, [type]: keys }));
    };

    const handleAddRow = (type: 'email' | 'link') => {
        if (type === 'email') {
            const newRow = {
                key: `${emailData.length + 1}`,
                no: emailData.length + 1,
                emailId: '',
                isPrimary: false,
            };
            setEmailData([...emailData, newRow]);
        } else {
            const newRow = {
                key: `${linkData.length + 1}`,
                no: linkData.length + 1,
                linkDocumentType: '',
                linkName: '',
                linkTitle: '',
            };
            setLinkData([...linkData, newRow]);
        }
    };

    const handleSaveInlineEdit = (type: 'email' | 'link') => async (updated: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                if (type === 'email') {
                    setEmailData((prev: any) =>
                        prev.map((row: any) => (row.key === updated.key ? updated : row))
                    );
                    message.success(`Email ID row ${updated.no} saved successfully!`);
                } else {
                    setLinkData((prev: any) =>
                        prev.map((row: any) => (row.key === updated.key ? updated : row))
                    );
                    message.success(`Reference row ${updated.no} saved successfully!`);
                }
                resolve();
            }, 300);
        });
    };

    return (
        <div className="p-4">
            <Title level={4} className="mb-2">Contact Information</Title>
            <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <InputBox required label="First Name" name="firstName" inputPlaceholder="Enter First Name" />
                <InputBox label="Middle Name" name="middleName" inputPlaceholder="Enter Middle Name" />
                <InputBox label="Last Name" name="lastName" inputPlaceholder="Enter Last Name" />
                <InputBox label="User ID" name="userId" inputPlaceholder="Enter User ID" />
                <InputBox label="Address" name="address" inputPlaceholder="Enter Address" />
                <SelectBox
                    label="Salutation"
                    name="salutation"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Mr.', 'Ms.', 'Mrs.', 'Dr.'].includes(opt.label))}
                    selectPlaceholder="Select Salutation"
                />
                <InputBox label="Designation" name="designation" inputPlaceholder="Enter Designation" />
                <SelectBox
                    label="Gender"
                    name="gender"
                    keyField="value"
                    valueField="label"
                    selectOptions={commonOptions.filter(opt => ['Male', 'Female', 'Other'].includes(opt.label))}
                    selectPlaceholder="Select Gender"
                />
                <InputBox label="Company Name" name="companyName" inputPlaceholder="Enter Company Name" />
                <Form.Item name="sendReadReceipt" valuePropName="checked" className="col-span-full">
                    <Checkbox>Send Read Receipt</Checkbox>
                </Form.Item>
            </div>

            {/* Email Table */}
            <div className="mt-2">
                <Title level={4} className=" mb-4">Contact Details</Title>
                <CommonTableComponent
                    columns={emailColumns()}
                    data={emailData}
                    allowInlineEdit
                    onSaveInlineEdit={handleSaveInlineEdit('email')}
                    allowRowSelect
                    onRowSelect={handleRowSelect('email')}
                    selectedRowKeys={selectedKeys.email}
                />
                <Button type="dashed" onClick={() => handleAddRow('email')} className="mt-2">
                    Add Row
                </Button>
            </div>

            {/* Link Reference Table */}
            <div className="mt-4">
                <Title level={4} className="mt-4 mb-4">Reference</Title>
                <CommonTableComponent
                    columns={linkColumns()}
                    data={linkData}
                    allowInlineEdit
                    onSaveInlineEdit={handleSaveInlineEdit('link')}
                    allowRowSelect
                    onRowSelect={handleRowSelect('link')}
                    selectedRowKeys={selectedKeys.link}
                />
                <Button type="dashed" onClick={() => handleAddRow('link')} className="mt-2">
                    Add Row
                </Button>
            </div>

            {/* Flags */}
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4">
                <Form.Item name="isPrimaryContact" valuePropName="checked">
                    <Checkbox>Is Primary Contact</Checkbox>
                </Form.Item>
                <Form.Item name="isBillingContact" valuePropName="checked">
                    <Checkbox>Is Billing Contact</Checkbox>
                </Form.Item>
            </div>

            {/* More Info */}
            <Title level={4} className=" mb-4">More Information</Title>
            <div className="grid grid-cols- md:grid-cols-2 gap-x-6 gap-y-4">
                <InputBox label="Department" name="department" inputPlaceholder="Enter Department" />
                <Form.Item name="unsubscribed" valuePropName="checked" className="col-span-full">
                    <Checkbox>Unsubscribed</Checkbox>
                </Form.Item>
            </div>
        </div>
    );
};

export default ContactDetailsForm;
