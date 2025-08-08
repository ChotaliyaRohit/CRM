import React from 'react';
import { qualificationStatusOptions, ADD_ADDRESS_MAX_LENGTH, leadStatusOptions, leadTypeOptions, MOBILE_NUMBER_MAX_LENGTH, MOBILE_NUMBER_MIN_LENGTH, ruleForNumber, salutationOptions, genderOptions, ADD_CONTACT_MAX_LENGTH, industryOptions, marketSegmentOptions } from '@/utils/constant';
import { Skeleton, Form, Checkbox, Collapse, Button, Switch, Divider } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { PlusOutlined } from '@ant-design/icons';
import { ContactIcon, CreatorIcon, dltIcon, LocationIcon, OrganizationIcon, UserIcon } from '@/utils/icons/icons';

const { Panel } = Collapse;
const LeadContactForm: React.FC<any> = ({ form, activePanels, onPanelChange, disabled }: any) => {
    // Function to handle primary checkbox change for contacts
    const handlePrimaryContactChange = (changedIndex: number) => {
        const currentContacts = form.getFieldValue('contacts');
        const updatedContacts = currentContacts.map((contact: any, index: number) => ({
            ...contact,
            isPrimary: (index === changedIndex) // Set true for the clicked one, false for others
        }));
        form.setFieldsValue({ contacts: updatedContacts });
    };


    return (
        <>

           

            {/* <div className='basicInfo contact bg-white shadow-md mt-6'> */}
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
                            initialValue={[{
                                email: undefined, mobileNumber: undefined, phone: undefined,
                                website: undefined, whatsapp: undefined, phoneExt: undefined, isPrimary: true
                            }]}
                        >
                            {(fields, { add, remove }) => (
                                <>
                                    {fields.map((field: any, index: any) => (
                                        <>
                                            <div key={field.key} className="border border-gray-300 rounded-md mb-4 bg-white shadow-sm relative"> {/* Added card styling */}
                                                <div className="dlt-icon" style={{ position: 'absolute', top: 0, right: 10 }}>
                                                    {
                                                        fields?.length > 1 && <Button
                                                            className="dlt-icon"
                                                            onClick={() => {
                                                                console.log('Removing contact at index:', field.name);
                                                                remove(field.name);
                                                                const currentContacts = form.getFieldValue('contacts');
                                                                if (currentContacts && currentContacts.length > 0 && !currentContacts.some(c => c.isPrimary)) {
                                                                    handlePrimaryContactChange(0);
                                                                }
                                                            }}
                                                        >
                                                            {dltIcon}
                                                        </Button>
                                                    }
                                                </div>
                                                <div className="grid grid-cols-3 gap-4 mt-8">

                                                    <Skeleton active={true} loading={false}>
                                                        <InputBox disabled={disabled}
                                                            label="First Name"
                                                            name={[field.name, 'firstName']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'firstName']} // FIXED: Correct fieldKey
                                                            required
                                                            inputPlaceholder="First Name"
                                                            validateAsNumber={false}
                                                            validateAsString
                                                            max={50}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Middle Name"
                                                            name={[field.name, 'middleName']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'middleName']} // FIXED: Correct fieldKey
                                                            inputPlaceholder="Middle Name"
                                                            validateAsNumber={false}
                                                            validateAsString
                                                            max={50}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Last Name"
                                                            name={[field.name, 'lastName']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'lastName']} // FIXED: Correct fieldKey
                                                            // required
                                                            inputPlaceholder="Last Name"
                                                            validateAsNumber={false}
                                                            validateAsString
                                                            max={50}
                                                        />    <SelectBox disabled={disabled}
                                                            label="Gender"
                                                            name={[field.name, 'gender']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'gender']} // FIXED: Correct fieldKey
                                                            keyField="value"
                                                            valueField="label"
                                                            selectOptions={genderOptions}
                                                            selectPlaceholder="Gender"
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Email"
                                                            name={[field.name, 'email']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'email']} // FIXED: Correct fieldKey
                                                            inputPlaceholder="Email"
                                                            required
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            isEmail
                                                            max={100}
                                                        />  <InputBox disabled={disabled}
                                                            label="Job Title"
                                                            name={[field.name, 'jobTitle']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'jobTitle']} // FIXED: Correct fieldKey
                                                            inputPlaceholder="Job Title"
                                                            validateAsNumber={false}
                                                            validateAsString={true}
                                                            max={100}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Mobile Number"
                                                            name={[field.name, 'mobileNumber']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'mobileNumber']} // FIXED: Correct fieldKey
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
                                                            name={[field.name, 'phone']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'phone']} // FIXED: Correct fieldKey
                                                            inputPlaceholder="Phone"
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            max={MOBILE_NUMBER_MAX_LENGTH}
                                                            min={MOBILE_NUMBER_MIN_LENGTH}
                                                            rules={ruleForNumber}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Website"
                                                            name={[field.name, 'website']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'website']} // FIXED: Correct fieldKey
                                                            inputPlaceholder="Website"
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            rules={[{ type: 'url', message: 'Please enter a valid URL!', whitespace: true }]} // Ensure URL validation rule is present
                                                            max={200}
                                                        />
                                                        <InputBox disabled={disabled}
                                                            label="Whatsapp"
                                                            name={[field.name, 'whatsapp']} // FIXED: Correct name
                                                            fieldKey={[field.fieldKey, 'whatsapp']} // FIXED: Correct fieldKey
                                                            inputPlaceholder="Whatsapp"
                                                            validateAsNumber={false}
                                                            validateAsString={false}
                                                            max={MOBILE_NUMBER_MAX_LENGTH}
                                                            min={MOBILE_NUMBER_MIN_LENGTH}
                                                            rules={ruleForNumber}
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
                                                    </Skeleton>
                                                </div>
                                                {/* Primary Checkbox for Contact */}
                                                <Form.Item
                                                    name={[field.name, 'isPrimary']} // Correctly points to the field's isPrimary
                                                    fieldKey={[field.fieldKey, 'isPrimary']} // Correct fieldKey
                                                    valuePropName="checked"
                                                    className="mt-4"
                                                >
                                                    <Checkbox
                                                        disabled={disabled}
                                                        checked={form.getFieldValue(['contacts', index, 'isPrimary'])} // Ensure checkbox reflects current state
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