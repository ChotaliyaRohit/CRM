'use client';
import React, { useState } from 'react';
import {
    message,
} from 'antd';


import { useDispatch } from 'react-redux';
import { addOpenModal, reduxSliceData } from '@/redux/features/reduxData';
import { useSelector } from 'react-redux';
import DetailsTab from './Tab/DetailsTab';
import AddressAndContactTab from './Tab/AddressAndContactTab';
import TermsTab from './Tab/TermsTab';
import MoreInfoTab from './Tab/MoreInfoTab';
import BillOfMaterialModal from './GetItemsFormModal/PurchaseBillOfMaterialModal';
import SalesOrderModal from './GetItemsFormModal/PurchaseSalesOrderModal';
import ProductBundleModal from '../GetItemsFormModal/ProductBundleModal';
import PaymentTab from './Tab/PaymentTab';
import TabComponent from '@/component/commons/tabComponent/TabComponent';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';


const CommonModal = dynamic(() => import('@/component/commons/modal/commonModal'), {
    loading: () => <Loader />,
    ssr: false
});

const AddNewPurchaseInvoice = () => {
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('details');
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

    const tabItems = [
        { key: 'details', label: 'Details', children: <div><DetailsTab /></div> },
        { key: 'payment', label: 'Payments', children: <div><PaymentTab /></div> },
        { key: 'addressandcontact', label: 'Address and Contact', children: <div><AddressAndContactTab /></div> },
        { key: 'terms', label: 'Terms', children: <div><TermsTab /></div> },
        { key: 'more', label: 'More Info', children: <div><MoreInfoTab /></div> },
    ]


    return (
        <>
            <CommonHeader
                modalOpenKey='commanModal'
                moreOutlinedBtn={false}
                addButtonUrl={null}
                buttonShowHide={[
                    { key: 'ListViewDrop', show: false },
                    { key: 'ReloadOutlinedBtn', show: false },
                    { key: 'MoreOutlinedBtn', show: true },
                    { key: 'AddButton', show: true },
                    { key: 'AddButtonText', show: 'Save' },
                ]}

            />
            <TabComponent
                tabList={tabItems}
                activeTab={activeTab}
                onChangeTab={setActiveTab} // updates active tab on change
            />


            <CommonModal
                onFinish={onFinish}
                modalOpenKey="commanModal"
                className="Testing"
                buttonText={
                    modalType == 1 ? ["Make Sales Order", 'Get Items']
                        : modalType == 2 ? ["Make Sales Order", 'Get Items']
                            : ["", 'Get Items']
                }
                title={modalTitles[String(modalType)]}
                body={
                    <>
                        {
                            modalType == 1 ? <>
                                <BillOfMaterialModal /> </>
                                : modalType == 2 ?
                                    <div><SalesOrderModal /></div>
                                    : modalType == 3 ?
                                        <div><ProductBundleModal /></div>
                                        : null
                        }

                    </>
                }
            />
        </>
    );
};

export default AddNewPurchaseInvoice;
