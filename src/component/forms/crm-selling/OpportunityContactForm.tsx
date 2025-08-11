import { Button, Checkbox, Form, Skeleton } from 'antd/es'
import React from 'react'
import InputBox from '@/component/commons/commonInput/Input';
import { dltIcon } from '@/utils/icons/icons';
import { PlusOutlined } from '@ant-design/icons';
const OpportunityContactForm = ({ form, activePanels, onPanelChange }: any) => {
    const handlePrimaryContactChange = (changedIndex: number) => {
        const currentContacts = form.getFieldValue('contacts');
        const updatedContacts = currentContacts.map((contact: any, index: number) => ({
            ...contact,
            isPrimary: (index === changedIndex) // Set true for the clicked one, false for others
        }));
        form.setFieldsValue({ contacts: updatedContacts });
    };
    const handlePrimaryAddressChange = (changedIndex: number) => {
        const currentAddresses = form.getFieldValue('addresses');
        const updatedAddresses = currentAddresses.map((address: any, index: number) => ({
            ...address,
            isPrimary: (index === changedIndex) // Set true for the clicked one, false for others
        }));
        form.setFieldsValue({ addresses: updatedAddresses });
    };
    return (<>

        <h2 className='form-title' >Primary Contact</h2 >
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
                        <div key={field.key} className="p-4 border border-gray-300 rounded-md mb-4 bg-white shadow-sm relative"> {/* Added card styling */}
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
                                 
                                    <InputBox
                                        required
                                        label="Contact Name"
                                        name="primaryContact_jobTitle"
                                        inputPlaceholder="Contact Name"
                                        validateAsString={true}
                                        max={100}
                                    />
                                    <InputBox
                                        label="Contact Email"
                                        name="primaryContact_email"
                                        inputPlaceholder="Contact Email"
                                        isEmail
                                        max={100}
                                    />
                                    <InputBox
                                        label="WhatsApp"
                                        name="primaryContact_whatsApp"
                                        inputPlaceholder="WhatsApp"
                                        validateAsNumber={true}
                                        AllowFloatValue={false} // Assuming WhatsApp is an integer number
                                        max={15} // Standard mobile number length
                                    />
                                       <InputBox
                                        required
                                        label="Job Title"
                                        name="primaryContact_jobTitle"
                                        inputPlaceholder="Job Title"
                                        validateAsString={true}
                                        max={100}
                                    />
                                    <InputBox
                                        label="Contact Mobile"
                                        name="primaryContact_mobile"
                                        inputPlaceholder="Contact Mobile"
                                        validateAsNumber={true}
                                        AllowFloatValue={false}
                                        max={15}
                                        min={8} // Assuming a minimum length for mobile numbers
                                    />
                                    <InputBox
                                        label="Phone"
                                        name="primaryContact_phone"
                                        inputPlaceholder="Phone"
                                        validateAsNumber={true}
                                        AllowFloatValue={false}
                                        max={15}
                                    />
                                    {/* <InputBox
                                        label="Opportunity Owner"
                                        name="primaryContact_opportunityOwner"
                                        inputPlaceholder="Opportunity Owner"
                                        validateAsString={true}
                                        max={100}
                                    /> */}
                                    <InputBox
                                        label="Reached Out Date"
                                        name="primaryContact_reachedOutDate"
                                        inputPlaceholder="23/07/2025"
                                        validateAsString={true}
                                        max={100}
                                    />
                                    {/* The 7th field in the grid appears to be "Phone Ext." from context */}
                                    <InputBox
                                        label="Phone Ext."
                                        name="primaryContact_phoneExt"
                                        inputPlaceholder="Phone Ext."
                                        validateAsNumber={true}
                                        AllowFloatValue={false}
                                        max={10} // Typical extension length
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
                                    checked={form.getFieldValue(['contacts', index, 'isPrimary'])} // Ensure checkbox reflects current state
                                    onChange={() => handlePrimaryContactChange(index)}
                                >
                                    Is Primary Contact
                                </Checkbox>
                            </Form.Item>
                        </div>
                    ))}

                    <Form.Item>
                        <Button type="dashed"
                            icon={<PlusOutlined />}
                            onClick={() => add({ isPrimary: false })}
                            className="mt-2">
                            Add More Contact
                        </Button>
                    </Form.Item>
                </>
            )}
        </Form.List>
        {/* <h2 className='form-title' >Address Details</h2>
        <Form.List
            name="addresses"
            initialValue={[{ // Ensure at least one address form is present initially
                city: undefined, state: undefined, country: undefined, isPrimary: true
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
                                }
                            </div>
                            <div className="grid grid-cols-3 gap-4 mt-4">
                                <Skeleton active={true} loading={false}>
                                    <InputBox
                                        label="Address"
                                        name="address"
                                        inputPlaceholder="Address"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={100}
                                    />
                                    <InputBox
                                        label="City"
                                        name="city"
                                        inputPlaceholder="City"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={50}
                                        required
                                    />
                                    <InputBox
                                        label="State"
                                        name="state"
                                        inputPlaceholder="State"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={50}
                                    />
                                    <InputBox
                                        label="Country"
                                        name="country"
                                        inputPlaceholder="Country"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={50}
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
                                    checked={form.getFieldValue(['addresses', index, 'isPrimary'])} // Ensure checkbox reflects current state
                                    onChange={() => handlePrimaryAddressChange(index)}
                                >
                                    Is Primary Address
                                </Checkbox>
                            </Form.Item>
                        </div>
                    ))}
                    <Form.Item>
                        <Button type="dashed"
                            icon={<PlusOutlined />}
                            onClick={() => add({ isPrimary: false })}
                            className="mt-2"
                        >
                            Add More Address
                        </Button>
                    </Form.Item>
                </>
            )}
        </Form.List> */}
    </>
    )
}

export default OpportunityContactForm