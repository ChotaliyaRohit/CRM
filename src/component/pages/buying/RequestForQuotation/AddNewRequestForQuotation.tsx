'use client';
import React from 'react';
import { message } from 'antd';

import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import { useSelector } from 'react-redux';
import RequestQuotationAdd from './RequestQuotationAdd/RequestQuotationAdd';
import CommonModal from '@/component/commons/modal/commonModal';
import BillOfMaterialModal from './GetItemsFormModal/PurchaseBillOfMaterialModal';
import SalesOrderModal from './GetItemsFormModal/PurchaseSalesOrderModal';
import ProductBundleModal from '../GetItemsFormModal/ProductBundleModal';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';


const AddNewRequestForQuotation = () => {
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
            <RequestQuotationAdd />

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

export default AddNewRequestForQuotation;
