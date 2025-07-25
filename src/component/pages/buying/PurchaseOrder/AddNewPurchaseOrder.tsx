'use client';
import React from 'react';
import {
    Select,
    Button,
    Tabs,
    message,
} from 'antd';

import SelectBox from '@/component/commons/selectbox/selectbox';
import TabPane from 'antd/es/tabs/TabPane';
import { MoreOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { addOpenModal, reduxSliceData } from '@/redux/features/reduxData';
import { useSelector } from 'react-redux';
import DetailsTab from './Tab/DetailsTab';
import AddressAndContactTab from './Tab/AddressAndContactTab';
import CommonModal from '@/component/commons/modal/commonModal';
import TermsTab from './Tab/TermsTab';
import MoreInfoTab from './Tab/MoreInfoTab';
import BillOfMaterialModal from './GetItemsFormModal/PurchaseBillOfMaterialModal';
import SalesOrderModal from './GetItemsFormModal/PurchaseSalesOrderModal';
import ProductBundleModal from '../GetItemsFormModal/ProductBundleModal';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';


const AddNewPurchaseOrder = () => {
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


            {/* <div className='flex items-center justify-between mb-4'>
                <div className='w-full'><h2 style={{ fontSize: "16px" }} className='font-semibold'>New Purchase Order</h2></div>
                <div className='flex items-center gap-3 justify-end w-full'>
                    <SelectBox
                        name="terms"
                        keyField="key"
                        valueField="label"
                        style={{ maxWidth: "190px", width: "100%", }}
                        mode={false}
                        required={false}
                        handleMultiSelectChange={handleMultiSelectChange}
                        selectOptions={[
                            { key: "4", label: "Bill of Material" },
                            { key: "5", label: "Sales Order" },
                            { key: "6", label: "Product Bundle" },
                        ]}
                        selectPlaceholder="Get Items Form"
                    />
                    <Button className='btn-outline'>{<MoreOutlined />}</Button>
                    <Button className='btn-main'>Save</Button>
                </div>
            </div> */}

            <Tabs defaultActiveKey="1" type="card">
                <TabPane tab="Details" key="1">
                    <DetailsTab />
                </TabPane>
                <TabPane tab="Address and Contact" key="2">
                    <AddressAndContactTab />
                </TabPane>

                <TabPane tab="Terms" key="3">
                    <TermsTab />
                </TabPane>
                <TabPane tab="More Info" key="4">
                    <MoreInfoTab />
                </TabPane>

            </Tabs>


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

export default AddNewPurchaseOrder;
