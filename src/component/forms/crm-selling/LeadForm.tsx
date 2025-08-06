import React from 'react';
import { qualificationStatusOptions, ADD_ADDRESS_MAX_LENGTH } from '@/utils/constant';
import { Skeleton, Form, Checkbox, Collapse, Button, Switch } from 'antd/es';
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

            <div className='basicInfo bg-white shadow-md'>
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

                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>Created By</strong></label>
                        <SelectBox
                            name="leadOwner"
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>

                    <InputBox
                        label="Description"
                        name="series"
                        inputPlaceholder="CRM-LEAD-YYYY"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={50}
                        disabled={false}
                    />
                </Skeleton>
                </div>
            </div>

            <div className='basicInfo contact bg-white shadow-md mt-6'>
                <div className='flex items-start justify-between'>
                <h2 className="flex items-center gap-2 mb-2">
                    <span className='text-white'>{ContactIcon}</span>
                    Contact Information
                </h2>
            
                <Form.Item
                    label="Primary"
                    name="hmiOffLine"
                    valuePropName="checked"
                    style={{ marginBottom:"0px"}}
                >
                <Switch
                    disabled={false}
                    checked={true}
                />
                </Form.Item>
                </div>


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

                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>Created By</strong></label>
                        <SelectBox
                            name="leadOwner"
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>

                    <InputBox
                        label="Description"
                        name="series"
                        inputPlaceholder="CRM-LEAD-YYYY"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={50}
                        disabled={false}
                    />
                </Skeleton>
                </div>
            </div>

            <div className='basicInfo organization bg-white shadow-md mt-6'>
                <h2 className="flex items-center gap-2 mb-6">
                    <span className='text-white'>{OrganizationIcon}</span>
                    Organization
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

                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>Created By</strong></label>
                        <SelectBox
                            name="leadOwner"
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>

                    <InputBox
                        label="Description"
                        name="series"
                        inputPlaceholder="CRM-LEAD-YYYY"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={50}
                        disabled={false}
                    />
                </Skeleton>
                </div>
            </div>

            <div className='basicInfo address bg-white shadow-md mt-6'>
                <div className='flex items-start justify-between'>
                    <h2 className="flex items-center gap-2 mb-2">
                        <span className='text-white'>{LocationIcon}</span>
                        Address
                    </h2>
                
                    <Form.Item
                        label="Primary"
                        name="hmiOffLine"
                        valuePropName="checked"
                        style={{ marginBottom:"0px"}}
                    >
                    <Switch
                        disabled={false}
                        checked={true}
                    />
                    </Form.Item>
                </div>
                <div className='grid grid-cols-4 gap-4'>
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Address"
                        name="address"
                        inputPlaceholder="CRM-LEAD-YYYY"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={50}
                        disabled={false}
                    />

                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>City</strong></label>
                        <SelectBox
                            name="leadOwner"
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>

                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>State</strong></label>
                        <SelectBox
                            name="state"
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>

                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>Country</strong></label>
                        <SelectBox
                            name="state"
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>
                    <div>
                        <Button className='btn-blue-gredient'>+ Add More</Button>
                    </div>
                </Skeleton>
                </div>
            </div>

            <div className='basicInfo qualification bg-white shadow-md mt-6'>
                <h2 className="flex items-center gap-2 mb-6">
                    <span className='text-white'>{LocationIcon}</span>
                    Qualification
                </h2>
                <div className='grid grid-cols-3 gap-4'>
                <Skeleton active={true} loading={false}>
                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>Qualification Status</strong></label>
                        <SelectBox
                            name="qualificationStatus"
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>

                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>Qualified By</strong></label>
                        <SelectBox
                            name="qualifiedBy"
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>

                    <div className='icon-selector'>
                        <label htmlFor="" style={{marginBottom:"6px", display:"inline-block"}}><strong className='font-semibold'>Qualified On</strong></label>
                        <SelectBox
                            name="qualifiedOn "
                            keyField="value"
                            valueField="label"
                            required={false}
                            selectOptions={[
                                { value: 'Height', label: 'height' },
                                { value: 'Weight', label: 'weight' },
                            ]}
                            selectPlaceholder="Select Creator"
                        />
                    </div>
                </Skeleton>
                </div>
            </div>
        </>
    );
};

export default LeadForm;