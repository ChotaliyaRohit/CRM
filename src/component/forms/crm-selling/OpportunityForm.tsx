
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { opportunityTypeOptions, salesStageOptions, sourceOptions, statusOptions, industryOptions, marketSegmentOptions, commonOptions, currencyOptions, languageOptions, genderOptions, MOBILE_NUMBER_MAX_LENGTH, MOBILE_NUMBER_MIN_LENGTH, salutationOptions, ruleForNumber, ADD_CONTACT_MAX_LENGTH, ADD_ADDRESS_MAX_LENGTH, requirementTypeOptions, assignToOptions } from '@/utils/constant';
import { dltIcon } from '@/utils/icons/icons';
import { PlusOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Skeleton } from 'antd/es';
import React from 'react';

const OpportunityForm: React.FC<any> = ({ form, disabled,requirementType,setRequirementType }: any) => {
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
            {/* New Opportunity Section (from image_ead3f3.png) */}
            <div className="grid grid-cols-3 gap-x-6 gap-y-2">
                <Skeleton active={true} loading={false}>
                    <InputBox disabled={disabled}
                        label="Opportunity Series"
                        name="series"
                        inputPlaceholder="CRM-LEAD-YYYY"
                        max={50}
                    />
                    <SelectBox disabled={disabled}
                        label="Opportunity Type"
                        name="opportunityType"
                        keyField="value"
                        valueField="label"
                        selectOptions={opportunityTypeOptions}
                        selectPlaceholder="Opportunity Type"
                    />
                    <SelectBox disabled={disabled}
                        label="Sales Stage"
                        name="salesStage"
                        keyField="value"
                        valueField="label"
                        selectOptions={salesStageOptions}
                        selectPlaceholder="Prospecting" // Placeholder from image
                    />
                    <InputBox disabled={disabled}
                        label="Opportunity From"
                        name="opportunityFrom"
                        inputPlaceholder="Opportunity From"
                        required
                        validateAsString={true}
                        max={100}
                    />

                    <SelectBox disabled={disabled}
                        label="Source"
                        name="source"
                        keyField="value"
                        valueField="label"
                        selectOptions={sourceOptions}
                        selectPlaceholder="Source"
                    />
                    <InputBox disabled={disabled}
                        label="Expected Closing Stage"
                        name="expectedClosingStage"
                        inputPlaceholder="Expected Closing Stage"
                        max={100}
                    />
                    {/* <InputBox disabled={disabled}
                        label="Party"
                        name="party"
                        inputPlaceholder="Party"
                        required
                        max={100}
                    /> */}
                    <InputBox disabled={disabled}
                        label="Opportunity Owner"
                        name="opportunityOwner"
                        inputPlaceholder="Opportunity Owner"
                        max={100}
                    />
                    <InputBox disabled={disabled}
                        label="Probability (%)"
                        name="probability"
                        inputPlaceholder="100.0000"
                        validateAsNumber={true}
                        AllowFloatValue={true}
                        max={7} // e.g., 100.0000 has 7 characters
                    />
                    <SelectBox disabled={disabled}
                        label="Status"
                        name="status"
                        keyField="value"
                        valueField="label"
                        selectOptions={statusOptions}
                        selectPlaceholder="Status"
                        required
                    />

            <InputBox
              label="Description"
              name="description"
              inputPlaceholder="CRM-LEAD-YYYY"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={false}
            />

             <SelectBox
            disabled={disabled}
            label="Requirement Type"
            name="requirementType"
            keyField="value"
            valueField="label"
            selectOptions={requirementTypeOptions}
            selectPlaceholder="Select Requirement Type"
            mode="multiple"
            selectDefaultValue={requirementType}
            handleMultiSelectChange={(value: any) => {
            setRequirementType(value)}}
            />
            <SelectBox
              disabled={disabled}
              label="Assign To"
              name="assignTo"
              keyField="value"
              valueField="label"
              selectOptions={assignToOptions}
              selectPlaceholder="Select Assign To"
            />

            <InputBox
              label="Tentative Cost"
              name="tentativeCost"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={false}
            />
                    {/* Placeholder for the 10th grid cell if needed, or remove if not strict 3x3 */}
                    <div></div>
                    <div></div>
                </Skeleton>
            </div>
            {/* <h2 className='form-title'>Contact Information</h2>

            <Form.List
                name="contacts"
                initialValue={[{
                    email: undefined, mobileNumber: undefined, phone: undefined,
                    website: undefined, whatsapp: undefined, phoneExt: undefined, isPrimary: true
                }]}
            >
                {(fields, { add, remove }) => (
                    <>
                        {fields.map((field, index) => (
                            <div key={field.key} className="p-4 border border-gray-300 rounded-md mb-4 bg-white shadow-sm relative">
                                <div className="dlt-icon" style={{ position: 'absolute', top: 10, right: 10 }}>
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
                                <div className="grid grid-cols-3 gap-4 mt-4">

                                    <Skeleton active={true} loading={false}>
                                        <SelectBox disabled={disabled}
                                            label="Salutation"
                                            name={[field.name, 'salutation']} // FIXED: Correct name
                                            fieldKey={[field.fieldKey, 'salutation']} // FIXED: Correct fieldKey
                                            keyField="value"
                                            valueField="label"
                                            selectOptions={salutationOptions}
                                            selectPlaceholder="Salutation"
                                        />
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
                        ))}

                        {!disabled && <Form.Item>
                            <Button type="dashed"
                                icon={<PlusOutlined />}
                                disabled={form.getFieldValue('contacts')?.length === ADD_CONTACT_MAX_LENGTH}

                                onClick={() => add({ isPrimary: false })}
                                className="mt-2">
                                Add More Contact
                            </Button>
                        </Form.Item>}
                    </>
                )}
            </Form.List> */}
            {/* Organization Section (from image_ead3f3.png and image_f6b5e1.png) */}
            <h2 className='form-title' >Customer Details</h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox disabled={disabled}
                        label="Customer Name"
                        name="customerName"
                        inputPlaceholder="Customer Name"
                        validateAsString={true}
                        max={50}
                    />

                    <SelectBox disabled={disabled}
                        label="Industry"
                        name="industry"
                        keyField="value"
                        valueField="label"
                        selectOptions={industryOptions}
                        selectPlaceholder="Industry"
                    />
                    <InputBox disabled={disabled}
                        label="City"
                        name="city"
                        inputPlaceholder="City"
                        validateAsString={true}
                        max={50}
                    />

                    <InputBox disabled={disabled}
                        label="No. Of Employees"
                        name="noOfEmployees"
                        inputPlaceholder="No. Of Employees"
                        validateAsNumber={true}
                        AllowFloatValue={false}
                        max={10}
                    />
                    <SelectBox disabled={disabled}
                        label="Market Segment"
                        name="marketSegment"
                        keyField="value"
                        valueField="label"
                        selectOptions={marketSegmentOptions}
                        selectPlaceholder="Market Segment"
                    />
                    <InputBox disabled={disabled}
                        label="State"
                        name="state"
                        inputPlaceholder="State"
                        validateAsString={true}
                        max={50}
                    />
                    <InputBox disabled={disabled}
                        label="Annual Revenue"
                        name="annualRevenue"
                        inputPlaceholder="Annual Revenue"
                        validateAsNumber={true}
                        AllowFloatValue={true}
                        max={18}
                    />
                    <SelectBox disabled={disabled}
                        label="Country"
                        name="country"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Assuming commonOptions contains countries like "India"
                        selectPlaceholder="Country"
                    />

                </Skeleton>
            </div>
            {/* <h2 className='form-title' >Address Details</h2>
            <Form.List
                name="addresses"
                initialValue={[{ // Ensure at least one address form is present initially
                    city: undefined, state: undefined, country: undefined, address: undefined, isPrimary: true // Added 'address' here
                }]}
            >
                {(fields, { add, remove }) => (
                    <>
                        {fields.map((field, index) => (
                            <div key={field.key} className="p-4 border border-gray-300 rounded-md mb-4 bg-white shadow-sm relative"> 
                                <div className="dlt-icon" style={{ position: 'absolute', top: 10, right: 10 }}>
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
                                <div className="grid grid-cols-2 gap-4 mt-4">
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
                                        <InputBox disabled={disabled}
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
                        ))}
                        {!disabled && <Form.Item>
                            <Button type="dashed"
                                disabled={form.getFieldValue('addresses')?.length === ADD_ADDRESS_MAX_LENGTH}

                                icon={<PlusOutlined />}
                                onClick={() => add({ isPrimary: false })}
                                className="mt-2"
                            >
                                Add More Address
                            </Button>
                        </Form.Item>}
                    </>
                )}
            </Form.List> */}
            {/* Opportunity Value Section (from image_ead3f3.png) */}
            <h2 className='form-title' >Opportunity Value</h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <SelectBox disabled={disabled}
                        label="Currency"
                        name="currency"
                        keyField="value"
                        valueField="label"
                        selectOptions={currencyOptions}
                        selectPlaceholder="Currency"
                    />
                    <InputBox disabled={disabled}
                        label="Exchange Rate"
                        name="exchangeRate"
                        inputPlaceholder="1.000"
                        validateAsNumber={true}
                        AllowFloatValue={true}
                        max={10} // Based on 1.000, assuming more digits possible
                    />
                    <InputBox disabled={disabled}
                        label="Opportunity Amount (INR)"
                        name="opportunityAmountINR"
                        inputPlaceholder="Opportunity Amount (INR)"
                        validateAsNumber={true}
                        AllowFloatValue={true}
                    />
                    <InputBox disabled={disabled}
                        label="Opportunity Amount (INR)"
                        name="opportunityAmountINR_display"
                        inputPlaceholder="Rs. 0.00"
                    />
                </Skeleton>
            </div>

            {/* More Info Section (from image_ead3f3.png) */}
            {/* <h2 className='form-title' >More Info</h2>
            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox disabled={disabled}
                        label="Company"
                        name="company"
                        inputPlaceholder="Smart" // Placeholder from image
                        required
                        max={100}
                    />
                    <SelectBox disabled={disabled}
                        label="Print Language"
                        name="printLanguage"
                        keyField="value"
                        valueField="label"
                        selectOptions={languageOptions}
                        selectPlaceholder="English" // Placeholder from image
                    />
                    <InputBox
                        label="Opportunity Date"
                        name="opportunityDate"
                        inputPlaceholder="24-05-2025" // Placeholder from image
                        // Assuming this is a date picker field, but using InputBox for now
                        // You might need a custom DatePicker component if your InputBox doesn't handle dates visually
                        validateAsString={false} // Date format is not strict string
                        validateAsNumber={false} // It's a date string
                        max={10} // DD-MM-YYYY
                    />
                </Skeleton>
            </div> */}

        </>
    );
};

export default OpportunityForm;