import SelectBox from '@/component/commons/selectbox/selectbox';
import { Divider } from 'antd';
import React from 'react';

const AddressAndContactTab: React.FC = () => {
    return (
        <div className=''>
            <div className=''>
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Supplier Address</h2>
                <div className="grid grid-cols-3 gap-4">
                    <SelectBox
                        label="Select Supplier Address"
                        name="SelectSupplierAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[
                            { value: 'Tax Category', label: 'Tax Category' },
                            { value: 'Tax Category 2', label: 'Tax Category 2' },
                        ]}
                        selectPlaceholder="Search or create"
                    />

                    <SelectBox
                        label="Contact Person"
                        name="supplierContact"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder=""
                    />
                </div>
            </div>

            <Divider></Divider>

            <div className=''>
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Shipping Address</h2>
            <div className="grid grid-cols-3 gap-4">
                    <SelectBox
                        label="Select Dispatch Address"
                        name="dispatchAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[
                            { value: 'Dispatch Address', label: 'Dispatch Address' },
                            { value: 'Dispatch Address 2', label: 'Dispatch Address 2' },
                        ]}
                        selectPlaceholder="Search or create"
                    />

                    <SelectBox
                        label="Select Shipping Address"
                        name="shippingAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[
                            { value: 'Dispatch Address', label: 'Dispatch Address' },
                            { value: 'Dispatch Address 2', label: 'Dispatch Address 2' },
                        ]}
                        selectPlaceholder=""
                    />
            </div>
            </div>

            <Divider></Divider>

            <div className=''>
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Company Billing Address</h2>
            <div className="grid grid-cols-2 gap-4">
                    <SelectBox
                        label="Select Billing Address"
                        name="BillingAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Search or create"
                        className="sm:col-span-1"
                    />
            </div>
            </div>

        </div>
    );
};

export default AddressAndContactTab;