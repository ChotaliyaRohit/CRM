import SelectBox from '@/component/commons/selectbox/selectbox';
import { Divider } from 'antd';
import React from 'react';

const AddressAndContactTab: React.FC = () => {
    return (
        <div className=''>
            <div className=''>
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Supplier Address</h2>
                <div className="grid grid-cols-2 gap-4">
                    <SelectBox
                        label="Supplier Address"
                        name="supplierAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}          // ← populate dynamically
                        selectPlaceholder="Search or create"
                    />

                    <SelectBox
                        label="Supplier Contact"
                        name="supplierContact"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}          // ← populate dynamically
                        selectPlaceholder="Search or create"
                    />
                </div>
            </div>

            <Divider></Divider>

            <div className=''>
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Shipping Address</h2>
            <div className="grid grid-cols-2 gap-4">


                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SelectBox
                        label="Dispatch Address"
                        name="dispatchAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Search or create"
                    />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SelectBox
                        label="Shipping Address"
                        name="shippingAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Search or create"
                    />
                </div>
            </div>
            </div>

            <Divider></Divider>

            <div className=''>
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Company Billing Address</h2>
            <div className="grid grid-cols-2 gap-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SelectBox
                        label="Company Billing Address"
                        name="companyBillingAddress"
                        keyField="value"
                        valueField="label"
                        selectOptions={[]}
                        selectPlaceholder="Search or create"
                        className="sm:col-span-1"
                    />
                    <div className="hidden sm:block" />
                </div>
            </div>
            </div>

        </div>
    );
};

export default AddressAndContactTab;