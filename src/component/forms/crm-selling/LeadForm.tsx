import React from 'react';
import { qualificationStatusOptions, ADD_ADDRESS_MAX_LENGTH, leadStatusOptions, leadTypeOptions, MOBILE_NUMBER_MAX_LENGTH, MOBILE_NUMBER_MIN_LENGTH, ruleForNumber, salutationOptions, genderOptions, ADD_CONTACT_MAX_LENGTH, industryOptions, marketSegmentOptions } from '@/utils/constant';
import { Skeleton, Form, Checkbox, Collapse, Button, Switch, Divider } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { PlusOutlined } from '@ant-design/icons';
import { ContactIcon, CreatorIcon, dltIcon, LocationIcon, OrganizationIcon, UserIcon } from '@/utils/icons/icons';

const { Panel } = Collapse;
const LeadForm: React.FC<any> = ({ form, activePanels, onPanelChange, disabled }: any) => {
    // Function to handle primary checkbox change for contacts
    const handlePrimaryContactChange = (changedIndex: number) => {
        const currentContacts = form.getFieldValue('contacts');
        const updatedContacts = currentContacts.map((contact: any, index: number) => ({
            ...contact,
            isPrimary: (index === changedIndex) // Set true for the clicked one, false for others
        }));
        form.setFieldsValue({ contacts: updatedContacts });
    };

    // Function to handle primary checkbox change for addresses
    const handlePrimaryAddressChange = (changedIndex: number) => {
        const currentAddresses = form.getFieldValue('addresses');
        const updatedAddresses = currentAddresses.map((address: any, index: number) => ({
            ...address,
            isPrimary: (index === changedIndex) // Set true for the clicked one, false for others
        }));
        form.setFieldsValue({ addresses: updatedAddresses });
    };
    return (
        <>

            {/* <div className='basicInfo bg-white shadow-md'> */}
            <div className='basicInfo bg-white '>
                <h2 className="flex items-center gap-2 mb-6">
                    <span className='text-white'>{UserIcon}</span>
                    Basic Information
                </h2>
                <div className='grid grid-cols-3 gap-4'>
                    <Skeleton active={true} loading={false}>
                        <InputBox
                            label="Series"
                            name="series"
                            inputPlaceholder="CRM-LEAD-YYYY"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={50}
                            disabled={false}
                        />
                        <SelectBox
                            label="Lead Owner"
                            name="leadOwner"
                            keyField="value"
                            valueField="label"
                            required={true}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                        <SelectBox disabled={disabled}
                            label='Status'
                            name="status"
                            keyField="value"
                            valueField="label"
                            required
                            selectOptions={leadStatusOptions}
                            selectPlaceholder="Select Status"
                        // defaultValue="lead"
                        />
                        <InputBox disabled={disabled}
                            label="Source"
                            name="source"
                            inputPlaceholder="Source"
                            validateAsNumber={false}
                            validateAsString
                            max={100}
                        />
                        <InputBox
                            label="Description"
                            name="series"
                            inputPlaceholder="CRM-LEAD-YYYY"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={50}
                            disabled={false}
                        />
                        <SelectBox disabled={disabled}
                            label="Lead Type"
                            name="leadType"
                            keyField="value"
                            valueField="label"
                            selectOptions={leadTypeOptions}
                            selectPlaceholder="Select Lead Type"
                        />
                    </Skeleton>
                </div>
            </div>

            {/* <div className='basicInfo contact bg-white shadow-md mt-6'> */}
            <div className='basicInfo contact bg-white mt-6'>
                <div className='flex items-start justify-between'>
                    <h2 className="flex items-center gap-2 mb-2">
                        <span className='text-white'>{ContactIcon}</span>
                        Contact Information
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

            <div className='basicInfo organization bg-white mt-6'>
                {/* <div className='basicInfo organization bg-white shadow-md mt-6'> */}
                <h2 className="flex items-center gap-2 mb-6">
                    <span className='text-white'>{OrganizationIcon}</span>
                    Organization
                </h2>
                <div className='grid grid-cols-3 gap-4'>
                    <Skeleton active={true} loading={false}>
                        <InputBox disabled={disabled}
                            label="Organization Name"
                            name="organizationName"
                            required
                            inputPlaceholder="Organization Name"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={100}
                        />
                        <InputBox disabled={disabled}
                            label="Annual Revenue"
                            name="annualRevenue"
                            inputPlaceholder="Annual Revenue"
                            validateAsNumber={true}
                            max={18}
                        />
                        <InputBox disabled={disabled}
                            label="Territory"
                            name="territory"
                            inputPlaceholder="Territory"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={50}
                        />
                        <InputBox disabled={disabled}
                            label="No of Employees"
                            name="noOfEmployees"
                            inputPlaceholder="No of Employees"
                            // validateAsNumber={true}
                            max={10}
                        />
                        <SelectBox disabled={disabled}
                            label="Industry"
                            name="industry"
                            keyField="value"
                            valueField="label"
                            selectOptions={industryOptions}
                            selectPlaceholder="Industry"
                        />
                        {/* <InputBox disabled={disabled}
                                               label="Fax"
                                               name="fax"
                                               inputPlaceholder="Fax"
                                               // validateAsNumber
                                               max={20}
                                           /> */}
                        <SelectBox disabled={disabled}
                            label="Market Segment"
                            name="marketSegment"
                            keyField="value"
                            valueField="label"
                            selectOptions={marketSegmentOptions}
                            selectPlaceholder="Market Segment"
                        />
                    </Skeleton>
                </div>
            </div>

            {/* <div className='basicInfo address bg-white shadow-md mt-6'> */}
            <div className='basicInfo address bg-white  mt-6'>
                <div className='flex items-start justify-between'>
                    <h2 className="flex items-center gap-2 mb-2">
                        <span className='text-white'>{LocationIcon}</span>
                        Address Details
                    </h2>

                    {/* <Form.Item
                        label="Primary"
                        name="hmiOffLine"
                        valuePropName="checked"
                        style={{ marginBottom: "0px" }}
                    >
                        <Switch
                            disabled={false}
                            checked={true}
                        />
                    </Form.Item> */}
                </div>
                <div className='grid grid-cols-1 gap-1'>
                    <Form.List
                        name="addresses"
                        initialValue={[{ // Ensure at least one address form is present initially
                            city: undefined, state: undefined, country: undefined, address: undefined, isPrimary: true // Added 'address' here
                        }]}
                    >
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map((field, index) => (
                                    <>
                                        <div key={field.key} className="border border-gray-300 rounded-md bg-white shadow-sm relative"> {/* Added card styling */}
                                            <div className="dlt-icon" style={{ position: 'absolute', top: 0, right: 10 }}>
                                                {fields?.length > 1 && (
                                                    <Button
                                                        className="dlt-icon"
                                                        onClick={() => {
                                                            console.log('Removing address at index:', field.name);
                                                            remove(field.name);
                                                            const currentAddresses = form.getFieldValue('addresses');
                                                            if (currentAddresses && currentAddresses.length > 0 && !currentAddresses.some(c => c.isPrimary)) {
                                                                handlePrimaryAddressChange(0);
                                                            }
                                                        }}
                                                    >
                                                        {dltIcon}

                                                    </Button>
                                                )}
                                            </div>

                                            <div className="grid grid-cols-3 gap-4 mt-8">
                                                <Skeleton active={true} loading={false}>
                                                    <InputBox disabled={disabled}
                                                        label='Address'
                                                        name={[field.name, 'address']} // FIXED: Correct name
                                                        fieldKey={[field.fieldKey, 'address']} // FIXED: Correct fieldKey
                                                        inputPlaceholder='Address'
                                                        validateAsNumber={false}
                                                        validateAsString={false}
                                                        max={100}
                                                        required
                                                    />
                                                    <InputBox disabled={disabled}
                                                        label="City"
                                                        name={[field.name, 'city']} // FIXED: Correct name
                                                        fieldKey={[field.fieldKey, 'city']} // FIXED: Correct fieldKey
                                                        inputPlaceholder="City"
                                                        validateAsNumber={false}
                                                        validateAsString={false}
                                                        max={50}
                                                        required
                                                    />
                                                    <InputBox disabled={disabled}
                                                        label="State"
                                                        name={[field.name, 'state']} // FIXED: Correct name
                                                        fieldKey={[field.fieldKey, 'state']} // FIXED: Correct fieldKey
                                                        inputPlaceholder="State"
                                                        validateAsNumber={false}
                                                        validateAsString={false}
                                                        max={50}
                                                    />
                                                    <InputBox
                                                        disabled={disabled}
                                                        label="Country"
                                                        name={[field.name, 'country']} // FIXED: Correct name
                                                        fieldKey={[field.fieldKey, 'country']} // FIXED: Correct fieldKey
                                                        inputPlaceholder="Country"
                                                        validateAsNumber={false}
                                                        validateAsString={false}
                                                        max={50}
                                                    />
                                                </Skeleton>
                                            </div>
                                            {/* Primary Checkbox for Address */}
                                            <Form.Item
                                                name={[field.name, 'isPrimary']}
                                                fieldKey={[field.fieldKey, 'isPrimary']}
                                                valuePropName="checked"
                                                className="mt-4"
                                            >
                                                <Checkbox
                                                    disabled={disabled}
                                                    checked={form.getFieldValue(['addresses', index, 'isPrimary'])}
                                                    onChange={() => handlePrimaryAddressChange(index)}
                                                >
                                                    Is Primary Address
                                                </Checkbox>
                                            </Form.Item>
                                        </div>
                                        {index !== fields.length - 1 && <Divider style={{ margin: "12px 0px", background: "#000000", opacity: "0.2" }} />}
                                    </>
                                ))}

                                {!disabled && <Form.Item>
                                    <Button
                                        icon={<PlusOutlined />}
                                        disabled={form.getFieldValue('addresses')?.length === ADD_ADDRESS_MAX_LENGTH}
                                        onClick={() => add({ isPrimary: false })}
                                        className="mt-6 btn-blue-gredient"
                                    >
                                        Add More Address
                                    </Button>
                                </Form.Item>}
                            </>
                        )}
                    </Form.List>
                </div>
            </div>

            <div className='basicInfo qualification bg-white shadow-md mt-6'>
                <h2 className="flex items-center gap-2 mb-6">
                    <span className='text-white'>{LocationIcon}</span>
                    Qualification
                </h2>
                <div className='grid grid-cols-3 gap-4'>
                    <Skeleton active={true} loading={false}>
                        <SelectBox disabled={disabled}
                            label="Qualification Status"
                            name="qualificationStatus"
                            keyField="value"
                            valueField="label"
                            selectOptions={qualificationStatusOptions}
                            selectPlaceholder="Unqualified" // Default value from image
                        // defaultValue="unqualified"
                        />
                        <InputBox
                            disabled={disabled}
                            label="Qualified By"
                            name="qualifiedBy"
                            inputPlaceholder="Qualified By"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={100}
                        />
                        <InputBox
                            disabled={disabled}
                            label="Qualified On"
                            name="qualifiedOn"
                            inputPlaceholder="Qualified On"
                            validateAsNumber={false}
                            // You might want to use a DatePicker component here instead of InputBox
                            // if it's truly a date field.
                            max={10} // For DD-MM-YYYY format
                        />
                    </Skeleton>
                </div>
            </div>
        </>
    );
};

export default LeadForm;