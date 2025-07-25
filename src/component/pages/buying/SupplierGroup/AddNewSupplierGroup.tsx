'use client';
import React from 'react';
import {
    Tabs,
    message,
} from 'antd';

import TabPane from 'antd/es/tabs/TabPane';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import { useSelector } from 'react-redux';
// import AddressAndContactTab from './Tab/AddressAndContactTab';
// import TermsTab from './Tab/SettingTab';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';


const AddNewSupplierGroup = () => {
    const dispatch = useDispatch();
    const { modalType, modalTitleName } = useSelector((state: any) => state.reduxData)

    const onFinish = () => {
        message.success('Form submitted successfully!');
        dispatch(addOpenModal('commanModal'));
    };

    const modalTitles: { [key: string]: string } = {
        1: 'Select Material Request',
        2: 'Select Supplier Quotation',
        3: 'Get Item from Product Bundle',
    };

    return (
        <>
            <CommonHeader
                modalOpenKey={null}
                moreOutlinedBtn={false}
                addButtonUrl={null}
                buttonShowHide={[
                    { key: 'ListViewDrop', show: false },
                    { key: 'ReloadOutlinedBtn', show: false },
                    { key: 'MoreOutlinedBtn', show: false },
                    { key: 'AddButton', show: true },
                    { key: 'AddButtonText', show: 'Save' },
                ]}

            />


            <div className="mt-6">
                {/* Top Section */}
                <div className="grid grid-cols-2 gap-4">
                    <InputBox
                        label="Supplier Group Name"
                        name="supplierGroupName"
                        required={true}
                        inputPlaceholder=""
                    />

                    <SelectBox
                        label="Parent Supplier Group"
                        name="parentSupplierGroup"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={false}
                        selectOptions={[
                            { value: 'Group-1', label: 'Group-1' },
                            { value: 'Group-2', label: 'Group-2' },
                        ]}
                        selectPlaceholder=""
                    />
                </div>

                {/* Checkbox */}
                <div className="mt-2">
                    <label className="inline-flex items-center space-x-2">
                        <input
                            type="checkbox"
                            name="isGroup"
                            className="form-checkbox h-4 w-4 text-blue-600"
                        />
                        <span className="text-sm font-medium">Is Group</span>
                    </label>
                </div>

                {/* Credit Limit Section */}
                <div className="mt-6 border-t pt-4">
                    <h2 className="text-lg font-bold mb-2">Credit Limit</h2>

                    <SelectBox
                        label="Default Payment Terms Template"
                        name="defaultPaymentTerms"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={false}
                        selectOptions={[
                            { value: 'Template-1', label: 'Template-1' },
                            { value: 'Template-2', label: 'Template-2' },
                        ]}
                        selectPlaceholder=""
                    />
                </div>
            </div>

        </>
    );
};

export default AddNewSupplierGroup;
