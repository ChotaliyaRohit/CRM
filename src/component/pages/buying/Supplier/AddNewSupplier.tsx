'use client';
import React, { useState } from 'react';
import {
    Tabs,
    message,
} from 'antd';

import TabPane from 'antd/es/tabs/TabPane';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import { useSelector } from 'react-redux';
import AddressAndContactTab from './Tab/AddressAndContactTab';
import TermsTab from './Tab/SettingTab';
import DetailsTab from './Tab/DetailsTab';
import TaxTab from './Tab/TaxTab';
import AccountingTab from './Tab/AccountingTab';
import PortalUsersTab from './Tab/PortalUsersTab';
import TabComponent from '@/component/commons/tabComponent/TabComponent';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';

const AddNewSupplier = () => {
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('details');
    const { modalType, modalTitleName } = useSelector((state: any) => state.reduxData)

    const onFinish = () => {
        message.success('Form submitted successfully!');
        dispatch(addOpenModal('commanModal'));
    };

    const tabItems = [
        { key: 'details', label: 'Details', children: <div><DetailsTab /></div> },
        { key: 'tax', label: 'Tax', children: <div><TaxTab /></div> },
        { key: 'addressandcontact', label: 'Address and Contact', children: <div><AddressAndContactTab /></div> },
        { key: 'accounting', label: 'Accounting', children: <div><AccountingTab /></div> },
        { key: 'setting', label: 'Setting', children: <div><TermsTab /></div> },
        { key: 'portalusers', label: 'Portal Users', children: <div><PortalUsersTab /></div> },
    ]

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
            <TabComponent
                tabList={tabItems}
                activeTab={activeTab}
                onChangeTab={setActiveTab} // updates active tab on change
            />
        </>
    );
};

export default AddNewSupplier;
