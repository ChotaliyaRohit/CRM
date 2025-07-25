'use client';
import React, { useState } from 'react';
import {
    Form,
    Input,
    Select,
    DatePicker,
    Button,
    Table,
    Row,
    Col,
    Space,
    InputNumber,
    Tabs,
    Card,
    Dropdown,
    Menu,
    message,
} from 'antd';

import TableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import SelectBox from '@/component/commons/selectbox/selectbox';
import TabPane from 'antd/es/tabs/TabPane';
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';
import { DownOutlined, MoreOutlined } from '@ant-design/icons';
import CommonModal from '@/component/commons/modal/commonModal';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import { useSelector } from 'react-redux';
import BillOfMaterialModal from '../GetItemsFormModal/BillOfMaterialModal';
import SalesOrderModal from '../GetItemsFormModal/SalesOrderModal';
import ProductBundleModal from '../GetItemsFormModal/ProductBundleModal';
import DetailsTab from './Tab/DetailsTab';
import TabComponent from '@/component/commons/tabComponent/TabComponent';
import TermsTab from './Tab/TermsTab';
import MoreInfoTab from './Tab/MoreInfoTab';
import CommonHeader from '@/component/commons/commonHeader/CommonHeader';

const { Option } = Select;

const NewMaterialRequest = () => {
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('details');
    const { modalType, modalTitleName } = useSelector((state: any) => state.reduxData)
    const menu = (
        <Menu
            items={[
                { key: "1", label: "Bill of Material" },
                { key: "2", label: "Sales Order" },
                { key: "3", label: "Product Bundle" },
            ]}
        />
    );

    const onFinish = () => {
        message.success('Form submitted successfully!');
        dispatch(addOpenModal('commanModal'));
    };
    const tabItems = [
        { key: 'details', label: 'Details', children: <div><DetailsTab /></div> },
        { key: 'terms', label: 'Terms', children: <div><TermsTab /></div> },
        { key: 'moreInfo', label: 'More Info', children: <div><MoreInfoTab /></div> },

    ]

    return (
        <>
            <CommonHeader
                modalOpenKey={"commanModal"}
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
                title={modalTitleName}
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

export default NewMaterialRequest;
