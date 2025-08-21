import React, { useEffect, useState } from 'react';
import {
    ADD_CONTACT_MAX_LENGTH,
    MOBILE_NUMBER_MAX_LENGTH,
    MOBILE_NUMBER_MIN_LENGTH,
    ruleForNumber
} from '@/utils/constant';
import { Skeleton, Form, Checkbox, Button, Flex, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import { PlusOutlined } from '@ant-design/icons';
import { closeIcon, dltIcon, loadIcon, saveIcon, ContactIcon } from '@/utils/icons/icons';
import dayjs from 'dayjs';
import Datepicker from '@/component/commons/commondatepicker/datepicker';

const LeadContactForm: React.FC<any> = ({ dynamicId, onFinish, form, disabled, data }: any) => {
    const [formLoading, setFormLoading] = useState(false);

    // === Build request body helper ===
    const buildRequestBody = (values: any) => {
        const updatedContacts = values?.contacts?.map((contact: any) => ({
            ...contact,
            reachedOutDate: contact.reachedOutDate
                ? dayjs(contact.reachedOutDate).format('YYYY-MM-DD')
                : null,
        }));
        return {
            leadId: dynamicId,
            contacts: updatedContacts,
        };
    };

    // === Handle Save ===
    const handleFinish = async (values: any) => {
        if (formLoading) return;
        setFormLoading(true);
        try {
            const requestBody = buildRequestBody(values);
            await onFinish?.(requestBody);
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setTimeout(() => setFormLoading(false), 2000);
        }
    };

    // === Handle Delete contact ===
    const handleDelete = (remove: any, name: number) => {
        remove(name);
        const currentValues = form.getFieldsValue();
        const requestBody = buildRequestBody(currentValues);
        onFinish?.(requestBody);
    };

    // === Ensure only one primary contact ===
    const handlePrimaryContactChange = (changedIndex: number) => {
        const currentContacts = form.getFieldValue('contacts') || [];
        const updatedContacts = currentContacts.map((c: any, i: number) => ({
            ...c,
            isPrimary: i === changedIndex,
        }));
        form.setFieldsValue({ contacts: updatedContacts });
    };

    // === Prefill contacts ===
    useEffect(() => {
        if (data && Array.isArray(data) && data.length > 0) {
            const formattedData = data.map((contact: any) => ({
                ...contact,
                reachedOutDate: contact.reachedOutDate ? dayjs(contact.reachedOutDate) : null,
            }));
            form.setFieldsValue({ contacts: formattedData });
        }
    }, [data, form]);

    return (
        <div className="basicInfo contact bg-white mt-6">
            <div className="flex items-start justify-between">
                <h2 className="flex items-center gap-2 mb-2">
                    <span className="text-white">{ContactIcon}</span>
                    Primary Contact
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-1">
                <Skeleton active={true} loading={false}>
                    <Form.List
                        name="contacts"
                        initialValue={
                            data && data.length > 0
                                ? data.map((contact: any) => ({
                                    ...contact,
                                    reachedOutDate: contact.reachedOutDate ? dayjs(contact.reachedOutDate) : null,
                                }))
                                : [
                                    {
                                        name: undefined,
                                        email: undefined,
                                        whatsAppNumber: undefined,
                                        jobTitle: undefined,
                                        mobileNumber: undefined,
                                        phoneNumber: undefined,
                                        reachedOutDate: undefined,
                                        phoneExtension: undefined,
                                        isPrimary: true,
                                    },
                                ]
                        }
                    >
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map((field, index) => (
                                    <div key={field.key} className="border border-gray-300 rounded-md mb-4 bg-white shadow-sm relative"> {/* Added card styling */}
                                        <div className="dlt-icon" style={{ position: 'absolute', top: 0, right: 10 }}>
                                            {/* Delete Button */}
                                            {fields.length > 1 && !disabled && (
                                                <Button
                                                    className='dlt-icon'
                                                    onClick={() => handleDelete(remove, field.name)}
                                                    danger
                                                >
                                                    {dltIcon}
                                                </Button>
                                            )}
                                        </div>

                                        {/* Contact Fields */}
                                        <div className="grid grid-cols-3 gap-4 mt-2 p-4">
                                            <InputBox
                                                disabled={disabled}
                                                label="Contact Name"
                                                name={[field.name, 'name']}
                                                inputPlaceholder="First Name"
                                                required
                                                max={50}
                                            />
                                            <InputBox
                                                disabled={disabled}
                                                label="Contact Email"
                                                name={[field.name, 'email']}
                                                inputPlaceholder="Email"
                                                required
                                                isEmail
                                                max={100}
                                            />
                                            <InputBox
                                                disabled={disabled}
                                                label="WhatsApp"
                                                name={[field.name, 'whatsAppNumber']}
                                                inputPlaceholder="Whatsapp"
                                                max={MOBILE_NUMBER_MAX_LENGTH}
                                                min={MOBILE_NUMBER_MIN_LENGTH}
                                                rules={ruleForNumber}
                                            />
                                            <InputBox
                                                disabled={disabled}
                                                label="Job Title"
                                                name={[field.name, 'jobTitle']}
                                                inputPlaceholder="Job Title"
                                                max={100}
                                            />
                                            <InputBox disabled={disabled}
                                                label="Phone Ext."
                                                name={[field.name, 'phoneExt']} // FIXED: Correct name
                                                fieldKey={[field.fieldKey, 'phoneExt']} // FIXED: Correct fieldKey
                                                inputPlaceholder="Phone Ext."
                                                validateAsNumber={false}
                                                validateAsString={false}
                                                max={MOBILE_NUMBER_MAX_LENGTH}
                                                min={MOBILE_NUMBER_MIN_LENGTH}
                                                rules={ruleForNumber}
                                            />
                                            <InputBox
                                                disabled={disabled}
                                                label="Contact Mobile"
                                                name={[field.name, 'mobileNumber']}
                                                inputPlaceholder="Mobile Number"
                                                required
                                                max={MOBILE_NUMBER_MAX_LENGTH}
                                                rules={ruleForNumber}
                                                min={MOBILE_NUMBER_MIN_LENGTH}
                                            />
                                            <InputBox
                                                disabled={disabled}
                                                label="Phone"
                                                name={[field.name, 'phoneNumber']}
                                                inputPlaceholder="Phone"
                                                max={MOBILE_NUMBER_MAX_LENGTH}
                                                min={MOBILE_NUMBER_MIN_LENGTH}
                                                rules={ruleForNumber}
                                            />
                                            <Datepicker
                                                disabled={disabled}
                                                label="Reached Out Date"
                                                name={[field.name, 'reachedOutDate']}
                                                format="DD-MMM-YYYY"
                                                placeholder="Select Date"
                                            />
                                            <InputBox
                                                disabled={disabled}
                                                label="Phone Ext."
                                                name={[field.name, 'phoneExtension']}
                                                inputPlaceholder="Phone Ext."
                                                rules={ruleForNumber}
                                            />
                                        </div>

                                        {/* Primary Contact Checkbox */}
                                        <Form.Item name={[field.name, 'isPrimary']} valuePropName="checked" className="mt-4">
                                            <Checkbox
                                                disabled={disabled}
                                                onChange={() => handlePrimaryContactChange(index)}
                                            >
                                                Is Primary Contact
                                            </Checkbox>
                                        </Form.Item>
                                    </div>
                                ))}

                                {/* Add More Contact Button */}
                                {!disabled && (
                                    <Form.Item>
                                        <Button
                                            disabled={form.getFieldValue('contacts')?.length === ADD_CONTACT_MAX_LENGTH}
                                            icon={<PlusOutlined />}
                                            onClick={() => add({ isPrimary: false })}
                                            className="mt-6 btn-blue-gredient"
                                        >
                                            Add More Contact
                                        </Button>
                                    </Form.Item>
                                )}

                                {/* Action Buttons */}
                                {!disabled && <Flex className="mt-6 mb-6" style={{ justifyContent: 'flex-end', gap: '12px' }}>
                                    <Button className="btn-outline" onClick={() => form.resetFields()}>
                                        {closeIcon}Cancel
                                    </Button>
                                    <Button
                                        onClick={() => handleFinish(form.getFieldsValue())}
                                        disabled={formLoading}
                                        type="primary"
                                        htmlType="submit"
                                        className="btn-main"
                                    >
                                        {formLoading ? loadIcon : saveIcon} Save
                                    </Button>
                                </Flex>}
                            </>
                        )}
                    </Form.List>
                </Skeleton>
            </div>
        </div>
    );
};

export default LeadContactForm;
