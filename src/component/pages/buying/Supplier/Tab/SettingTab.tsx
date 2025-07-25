import React from 'react';
import SelectBox from "@/component/commons/selectbox/selectbox";
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { Button, Checkbox, Divider } from 'antd';
import { EditOutlined } from '@ant-design/icons';

const SettingTab = () => {
    const data = Array.from({ length: 2 }, (_, i) => ({
        key: `${i + 1}`,
        itemCode: `MAT-MR-2025-0001 ${i + 1}`,
        requiredBy: `3${i}-05-2025`,
        quantity: `${250 * i}`,
        warehouse: i % 2 === 0 ? 'Stores-S' : 'Stores-P',
        id: `MAT-MR-2025-${String(i + 1).padStart(4, '0')}`,
    }));

    const Columns = [
        {
            title: 'Item Code',
            dataIndex: 'itemCode',
            key: 'itemCode',
        },
        {
            title: 'Required By',
            dataIndex: 'requiredBy',
            key: 'requiredBy',
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity',
            key: 'quantity',
        },
        {
            title: 'Target Warehouse',
            dataIndex: 'warehouse',
            key: 'warehouse',
        },
        {
            title: 'UOM',
            dataIndex: 'uom',
            key: 'uom',
        },
        {
            title: 'Action',
            render: (_: any, record: any) => <Button onClick={() => isEditable(record)}><EditOutlined /></Button>,
        },

    ];
    const isEditable = (record: any) => {
        console.log('Editing record:', record);
        // Implement your edit logic here
    };

    const onInlineEditClick = async (updatedRecord: any) => {
        console.log('Inline edit clicked for record:', updatedRecord);
    };

    return (
        <div>
            <div className='grid grid-cols-3 gap-4 mb-3'>
                <Checkbox>Allow Purchase Invoice Creation Without Purchase Order</Checkbox>
                <Checkbox>Is Frozen</Checkbox>
            </div>
            <div className='grid grid-cols-3 gap-4'>
                <Checkbox>Allow Purchase Invoice Creation Without Purchase Receipt</Checkbox>
                <Checkbox>Disabled</Checkbox>
            </div>

            <Divider></Divider>

            <div className="">
                <h2 style={{ fontSize: "16px", marginBottom: "5px", }} className='font-bold'>Block Supplier</h2>
                <div className='grid grid-cols-3 gap-4'>
                   <Checkbox>Block Supplier</Checkbox>
                </div>
            </div>
        </div>
    );
};

export default SettingTab;
