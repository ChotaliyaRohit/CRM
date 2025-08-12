// src/component/forms/customer/CustomerAddressForm.tsx
import React from 'react';
import { Button, Checkbox, Divider, Form, Skeleton, Typography } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { ADD_ADDRESS_MAX_LENGTH, ADD_CONTACT_MAX_LENGTH, commonOptions, genderOptions, MOBILE_NUMBER_MAX_LENGTH, MOBILE_NUMBER_MIN_LENGTH, ruleForNumber } from '@/utils/constant';
import { ContactIcon, dltIcon, LocationIcon } from '@/utils/icons/icons';
import { PlusOutlined } from '@ant-design/icons';

const { Title } = Typography;

interface CustomerAddressFormProps {
    form: any; // Ant Design form instance
    disabled: boolean; // To control if the form is editable
}

const CustomerAddressForm: React.FC<CustomerAddressFormProps> = ({ form,disabled }) => {
        const handlePrimaryAddressChange = (changedIndex: number) => {
        const currentAddresses = form.getFieldValue('addresses');
        const updatedAddresses = currentAddresses.map((address: any, index: number) => ({
            ...address,
            isPrimary: (index === changedIndex) // Set true for the clicked one, false for others
        }));
        form.setFieldsValue({ addresses: updatedAddresses });
    };
    return (
        <div >
            <div className="basicInfo address bg-white  mt-6">
                <div className="flex items-start justify-between">
                    <h2 className="flex items-center gap-2 mb-2">
                        <span className="text-white">{LocationIcon}</span>
                        Address Details
                    </h2>


                </div>
                <div className="grid grid-cols-1 gap-1">
                    <Form.List
                        name="addresses"
                        initialValue={[
                            {
                                // Ensure at least one address form is present initially
                                city: undefined,
                                state: undefined,
                                country: undefined,
                                address: undefined,
                                isPrimary: true, // Added 'address' here
                            },
                        ]}
                    >
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map((field, index) => (
                                    <>
                                        <div
                                            key={field.key}
                                            className="border border-gray-300 rounded-md bg-white shadow-sm relative"
                                        >
                                            {" "}
                                            <div
                                                className="dlt-icon"
                                                style={{ position: "absolute", top: 0, right: 10 }}
                                            >
                                                {fields?.length > 1 && (
                                                    <Button
                                                        className="dlt-icon"
                                                        onClick={() => {
                                                            console.log(
                                                                "Removing address at index:",
                                                                field.name
                                                            );
                                                            remove(field.name);
                                                            const currentAddresses =
                                                                form.getFieldValue("addresses");
                                                            if (
                                                                currentAddresses &&
                                                                currentAddresses.length > 0 &&
                                                                !currentAddresses.some((c) => c.isPrimary)
                                                            ) {
                                                                handlePrimaryAddressChange(0);
                                                            }
                                                        }}
                                                    >
                                                        {dltIcon}
                                                    </Button>
                                                )}
                                            </div>
                                            <div className="grid grid-cols-2  mt-8">
                                                <Skeleton active={true} loading={false}>
                                                    <InputBox
                                                        disabled={disabled}
                                                        label="Address"
                                                        name={[field.name, "address"]} // FIXED: Correct name
                                                        fieldKey={[field.fieldKey, "address"]} // FIXED: Correct fieldKey
                                                        inputPlaceholder="Address"
                                                        validateAsNumber={false}
                                                        validateAsString={false}
                                                        max={100}
                                                        required
                                                    />
                                                    <InputBox
                                                        disabled={disabled}
                                                        label="City"
                                                        name={[field.name, "city"]} // FIXED: Correct name
                                                        fieldKey={[field.fieldKey, "city"]} // FIXED: Correct fieldKey
                                                        inputPlaceholder="City"
                                                        validateAsNumber={false}
                                                        validateAsString={false}
                                                        max={50}
                                                        required
                                                    />
                                                    <InputBox
                                                        disabled={disabled}
                                                        label="State"
                                                        name={[field.name, "state"]} // FIXED: Correct name
                                                        fieldKey={[field.fieldKey, "state"]} // FIXED: Correct fieldKey
                                                        inputPlaceholder="State"
                                                        validateAsNumber={false}
                                                        validateAsString={false}
                                                        max={50}
                                                    />
                                                    <InputBox
                                                        disabled={disabled}
                                                        label="Country"
                                                        name={[field.name, "country"]} // FIXED: Correct name
                                                        fieldKey={[field.fieldKey, "country"]} // FIXED: Correct fieldKey
                                                        inputPlaceholder="Country"
                                                        validateAsNumber={false}
                                                        validateAsString={false}
                                                        max={50}
                                                    />
                                                </Skeleton>
                                            </div>
                                            <Form.Item
                                                name={[field.name, "isPrimary"]}
                                                fieldKey={[field.fieldKey, "isPrimary"]}
                                                valuePropName="checked"
                                                className="mt-4"
                                            >
                                                <Checkbox
                                                    disabled={disabled}
                                                    checked={form.getFieldValue([
                                                        "addresses",
                                                        index,
                                                        "isPrimary",
                                                    ])}
                                                    onChange={() => handlePrimaryAddressChange(index)}
                                                >
                                                    Is Primary Address
                                                </Checkbox>
                                            </Form.Item>
                                        </div>
                                        {index !== fields.length - 1 && (
                                            <Divider
                                                style={{
                                                    margin: "12px 0px",
                                                    background: "#000000",
                                                    opacity: "0.2",
                                                }}
                                            />
                                        )}
                                    </>
                                ))}

                                {!disabled && (
                                    <Form.Item>
                                        <Button
                                            icon={<PlusOutlined />}
                                            disabled={
                                                form.getFieldValue("addresses")?.length ===
                                                ADD_ADDRESS_MAX_LENGTH
                                            }
                                            onClick={() => add({ isPrimary: false })}
                                            className="mt-6 btn-blue-gredient"
                                        >
                                            Add More Address
                                        </Button>
                                    </Form.Item>
                                )}
                            </>
                        )}
                    </Form.List>
                </div>
            </div>
        </div>
    );
};

export default CustomerAddressForm;