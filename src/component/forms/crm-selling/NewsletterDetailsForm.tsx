// src/component/forms/NewsletterDetailsForm.tsx
import React, { useState } from 'react';
import { Form, Typography, Skeleton, Button, Checkbox, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

import { DUMMY_NEWSLETTER_ATTACHMENTS, DUMMY_NEWSLETTER_AUDIENCE } from '@/dummyData';
import { AudienceGroupColumns, AttachmentColumns } from '@/component/columns/crm-selling/AppointmentColumn';
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

const { Title } = Typography;

interface NewsletterDetailsFormProps {
    form: any; // Ant Design form instance
}

const NewsletterDetailsForm: React.FC<NewsletterDetailsFormProps> = ({ form }) => {

    const [audienceData, setAudienceData] = useState<any>(DUMMY_NEWSLETTER_AUDIENCE);
    const [attachmentData, setAttachmentData] = useState<any>(DUMMY_NEWSLETTER_ATTACHMENTS);
    const [selectedKeys, setSelectedKeys] = useState<Record<string, React.Key[]>>({
        audience: [],
        attachment: [],
    });
    const handleRowSelect = (type: 'audience' | 'attachment') => (keys: React.Key[]) => {
        setSelectedKeys(prev => ({ ...prev, [type]: keys }));
    };

    const handleAddRow = (type: 'audience' | 'attachment') => {
        if (type === 'audience') {
            const newRow = {
                key: `${audienceData.length + 1}`,
                no: audienceData.length + 1,
                groupName: '',
                audienceType: '',
            };
            setAudienceData([...audienceData, newRow]);
        } else {
            const newRow = {
                key: `${attachmentData.length + 1}`,
                no: attachmentData.length + 1,
                fileName: '',
                fileType: '',
            };
            setAttachmentData([...attachmentData, newRow]);
        }
    };
    const handleSaveInlineEdit = (type: 'audience' | 'attachment') => async (updated: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                if (type === 'audience') {
                    setAudienceData((prev: any) =>
                        prev.map((row: any) => (row.key === updated.key ? updated : row))
                    );
                    message.success(`Audience row ${updated.no} saved successfully!`);
                } else {
                    setAttachmentData((prev: any) =>
                        prev.map((row: any) => (row.key === updated.key ? updated : row))
                    );
                    message.success(`Attachment row ${updated.no} saved successfully!`);
                }
                resolve();
            }, 300);
        });
    };
    return (
        <div className="p-4">
            <Title level={4} className="mb-4">From</Title>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox label="Sender Name" name="senderName" inputPlaceholder="Enter Sender Name" />
                    <InputBox
                        label="Sender Email "
                        name="senderEmail"
                        inputPlaceholder="Enter Sender Email"
                        rules={[{ required: true, message: 'Sender Email is required!' }, { type: 'email', message: 'Invalid email format!' }]}
                        max={100}
                    />
                </Skeleton>
            </div>

            <div className="mt-2">
                <Title level={4} className=" mb-4">To</Title>
                <CommonTableComponent
                    columns={AudienceGroupColumns()}
                    data={audienceData}
                    allowInlineEdit
                    onSaveInlineEdit={handleSaveInlineEdit('audience')}
                    allowRowSelect
                    onRowSelect={handleRowSelect('audience')}
                    selectedRowKeys={selectedKeys.audience}
                />
                <Button type="dashed" onClick={() => handleAddRow('audience')} className="mt-2">
                    Add Row
                </Button>
            </div>


            <Title level={4} className="mt-8 mb-4">Subject</Title>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Subject "
                        name="subject"
                        inputPlaceholder="Enter Subject"
                        rules={[{ required: true, message: 'Subject is required!' }]}
                        max={250}
                    />
                </Skeleton>
            </div>

            <Title level={4} className="mt-8 mb-4">Content</Title>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <SelectBox
                        label="Content Type"
                        name="contentType"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions.filter(opt => ['HTML', 'Plain Text'].includes(opt.label))}
                        selectPlaceholder="Select Content Type"
                        required={false}
                    />
                    <Form.Item name="message" label="Message">
                        <CKEditorField
                            name="message"
                            placeholder="Enter newsletter message..."
                            height="400px"
                        />
                    </Form.Item>
                    <SelectBox
                        label="Campaign"
                        name="campaign"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions.filter(opt => ['Summer Sale 2024', 'New Product Launch Q3'].includes(opt.label))} // Example campaigns
                        selectPlaceholder="Select Campaign"
                    />
                </Skeleton>
            </div>

            <div className="mt-2">
                <Title level={4} className=" mb-4">Attachments</Title>
                <CommonTableComponent
                    columns={AttachmentColumns()}
                    data={attachmentData}
                    allowInlineEdit
                    onSaveInlineEdit={handleSaveInlineEdit('attachment')}
                    allowRowSelect
                    onRowSelect={handleRowSelect('attachment')}
                    selectedRowKeys={selectedKeys.attachment}
                />
                <Button type="dashed" onClick={() => handleAddRow('attachment')} className="mt-2">
                    Add Row
                </Button>
            </div>


            <Title level={4} className="mt-8 mb-4">Publishing Options</Title>
            <div className="grid grid-cols-3 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Form.Item name="sendUnsubscribeLink" valuePropName="checked">
                        <Checkbox>Send Unsubscribe Link</Checkbox>
                    </Form.Item>
                    <Form.Item name="sendWebViewLink" valuePropName="checked">
                        <Checkbox>Send Web View Link</Checkbox>
                    </Form.Item>
                    <Form.Item name="published" valuePropName="checked">
                        <Checkbox>Published as a web page</Checkbox>
                    </Form.Item>
                </Skeleton>
            </div>
        </div>
    );
};

export default NewsletterDetailsForm;