import React, { useEffect } from 'react';
import { qualificationStatusOptions, ADD_ADDRESS_MAX_LENGTH, leadStatusOptions, leadTypeOptions, MOBILE_NUMBER_MAX_LENGTH, MOBILE_NUMBER_MIN_LENGTH, ruleForNumber, salutationOptions, genderOptions, ADD_CONTACT_MAX_LENGTH, industryOptions, marketSegmentOptions } from '@/utils/constant';
import { Skeleton, Form, Checkbox, Collapse, Button, Switch, Divider, DatePicker } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import { PlusOutlined } from '@ant-design/icons';
import { ContactIcon, CreatorIcon, dltIcon, LocationIcon, OrganizationIcon, UserIcon } from '@/utils/icons/icons';
import dayjs from 'dayjs';
import Datepicker from '@/component/commons/commondatepicker/datepicker';

const { Panel } = Collapse;
const LeadContactForm: React.FC<any> = ({ form, disabled, data }: any) => {
    // Function to handle primary checkbox change for contacts
    const handlePrimaryContactChange = (changedIndex: number) => {
        const currentContacts = form.getFieldValue('contacts');
        const updatedContacts = currentContacts.map((contact: any, index: number) => ({
            ...contact,
            isPrimary: (index === changedIndex) // Set true for the clicked one, false for others
        }));
        form.setFieldsValue({ contacts: updatedContacts });
    };

    // Prefill contacts from API response if provided
    useEffect(() => {
        if (data && Array.isArray(data) && data.length > 0) {
            // Map the `name` field from API to the form's `name` field for display
            const formattedData = data.map(contact => ({
                ...contact,
                reachedOutDate: contact.reachedOutDate ? dayjs(contact.reachedOutDate, 'YYYY-MM-DD') : null, // Convert date string to dayjs object
            }));
            form.setFieldsValue({ contacts: formattedData });
        }
    }, [data, form]);

    return (
        <>
            <div className='basicInfo contact bg-white mt-6'>
                <div className='flex items-start justify-between'>
                    <h2 className="flex items-center gap-2 mb-2">
                        <span className='text-white'>{ContactIcon}</span>
                        Primary Contact
                    </h2>
                </div>
                <div className='grid grid-cols-1 gap-1'>
                    <Skeleton active={true} loading={false}>
                        <Form.List
                            name="contacts"
                            initialValue={
                                data && data?.length > 0
                                    ? data.map((contact: any) => ({
                                        ...contact,
                                        name: contact.name,
                                        reachedOutDate: contact.reachedOutDate ? dayjs(contact.reachedOutDate) : null,
                                    }))
                                    : [{
                                        name: undefined, email: undefined, whatsappNumber: undefined,
                                        jobTitle: undefined, mobileNumber: undefined, phoneNumber: undefined,
                                        reachedOutDate: undefined, phoneExtension: undefined, isPrimary: true
                                    }]
                            }
                        >
                            {(fields, { add, remove }) => (
                                <>
                                    {fields.map((field: any, index: any) => (
                                        <>
                                            <div key={field.key} className="border border-gray-300 rounded-md mb-4 bg-white shadow-sm relative"> {/* Added card styling */}
                                                <div className="dlt-icon" style={{ position: 'absolute', top: 0, right: 10 }}>
                                                    {
                                                        fields?.length > 1 && !disabled && <Button
                                                            className="dlt-icon"
                                                            onClick={() => {
                                                                remove(field.name);
                                                                const currentContacts = form.getFieldValue('contacts');
                                                                if (currentContacts && currentContacts.length > 0 && !currentContacts.some((c: any) => c.isPrimary)) {
                                                                    handlePrimaryContactChange(0);
                                                                }
                                                            }}
                                                        >
                                                            {dltIcon}
                                                        </Button>
                                                    }
                                                </div>
                                                <div className="grid grid-cols-3 gap-4 mt-2 p-4">
                                                    <Skeleton active={true} loading={false}>
                                                        {/* Mapped 'name' to 'name' */}
                                                        <InputBox disabled={disabled}
                                                            label="Contact Name"
                                                            name={[field.name, 'name']}
                                                            fieldKey={[field.fieldKey, 'name']}
                                                            required
                                                            inputPlaceholder="First Name"
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            max={50}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Contact Email"
                                                            name={[field.name, 'email']}
                                                            fieldKey={[field.fieldKey, 'email']}
                                                            inputPlaceholder="Email"
                                                            required
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            isEmail
                                                            max={100}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="WhatsApp"
                                                            name={[field.name, 'whatsappNumber']}
                                                            fieldKey={[field.fieldKey, 'whatsappNumber']}
                                                            inputPlaceholder="Whatsapp"
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            max={MOBILE_NUMBER_MAX_LENGTH}
                                                            min={MOBILE_NUMBER_MIN_LENGTH}
                                                            rules={ruleForNumber}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Job Title"
                                                            name={[field.name, 'jobTitle']}
                                                            fieldKey={[field.fieldKey, 'jobTitle']}
                                                            inputPlaceholder="Job Title"
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            max={100}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Contact Mobile"
                                                            name={[field.name, 'mobileNumber']}
                                                            fieldKey={[field.fieldKey, 'mobileNumber']}
                                                            inputPlaceholder="Mobile Number"
                                                            required
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            max={MOBILE_NUMBER_MAX_LENGTH}
                                                            rules={ruleForNumber}
                                                            min={MOBILE_NUMBER_MIN_LENGTH}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Phone"
                                                            name={[field.name, 'phoneNumber']}
                                                            fieldKey={[field.fieldKey, 'phoneNumber']}
                                                            inputPlaceholder="Phone"
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            max={MOBILE_NUMBER_MAX_LENGTH}
                                                            min={MOBILE_NUMBER_MIN_LENGTH}
                                                            rules={ruleForNumber}
                                                        />
                                                        <Datepicker
                                                            disabled={disabled}
                                                            label="Reached Out Date"
                                                            name={[field.name, 'reachedOutDate']}
                                                            fieldKey={[field.fieldKey, 'reachedOutDate']}
                                                            required={false}
                                                            showTime={false}
                                                            format="DD-MMM-YYYY"
                                                            placeholder="Select Date"
                                                        // handleChange={handleChangeDate}
                                                        // disabled={fileLoader}
                                                        // disabledDate={disabledDate}
                                                        />
                                                        {/* Replaced InputBox with DatePicker */}
                                                        {/* <Form.Item
                                                            name={[field.name, 'reachedOutDate']}
                                                            fieldKey={[field.fieldKey, 'reachedOutDate']}
                                                            label="Reached Out Date"
                                                            rules={[{ required: true, message: 'Please select a date!' }]}
                                                        >
                                                            <DatePicker className="w-full" disabled={disabled} />
                                                        </Form.Item> */}
                                                        <InputBox disabled={disabled}
                                                            label="Phone Ext."
                                                            name={[field.name, 'phoneExtension']}
                                                            fieldKey={[field.fieldKey, 'phoneExtension']}
                                                            inputPlaceholder="Phone Ext."
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            // max={MOBILE_NUMBER_MAX_LENGTH}
                                                            // min={MOBILE_NUMBER_MIN_LENGTH}
                                                            rules={ruleForNumber}
                                                        />
                                                    </Skeleton>
                                                </div>
                                                {/* Primary Checkbox for Contact */}
                                                <Form.Item
                                                    name={[field.name, 'isPrimary']}
                                                    fieldKey={[field.fieldKey, 'isPrimary']}
                                                    valuePropName="checked"
                                                    className="mt-4"
                                                >
                                                    <Checkbox
                                                        disabled={disabled}
                                                        checked={form.getFieldValue(['contacts', index, 'isPrimary'])}
                                                        onChange={() => handlePrimaryContactChange(index)}
                                                    >
                                                        Is Primary Contact
                                                    </Checkbox>
                                                </Form.Item>
                                            </div>
                                            {index < fields.length - 1 && <Divider style={{ margin: "12px 0px", background: "#000000", opacity: "0.2" }} />}
                                        </>
                                    ))}

                                    {!disabled && <Form.Item>
                                        <Button
                                            disabled={form.getFieldValue('contacts')?.length === ADD_CONTACT_MAX_LENGTH}
                                            icon={<PlusOutlined />}
                                            onClick={() => add({ isPrimary: false })}
                                            className="mt-6 btn-blue-gredient">
                                            Add More Contact
                                        </Button>
                                    </Form.Item>}
                                </>
                            )}
                        </Form.List>
                    </Skeleton>
                </div>
            </div>
        </>
    );
};

export default LeadContactForm;
