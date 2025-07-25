import React from 'react';
import SelectBox from "@/component/commons/selectbox/selectbox";
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { Button, Checkbox, Divider } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import InputBox from '@/component/commons/commonInput/Input';

const PaymentTab = () => {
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
            <div className="">
                <h2 style={{ fontSize: "16px", marginBottom: "5px", }} className='font-bold'>Advance Payments</h2>
                <div className='grid grid-cols-3 gap-4'>
                    <div className='mb-3'>
                        <Checkbox style={{ margin: "10px 0 15px 0" }}>Set Advances and Allocate (FIFO)</Checkbox>
                        <Button className='btn-outline'>Get Advances Paid</Button>
                    </div>
                </div>
                <div className='grid gap-4 mt-4'>
                    <div>
                        <CommonTableComponent
                            columns={Columns}
                            data={data}
                            allowInlineEdit={false}
                            allowRowSelect={true} // Enable row selection
                            paginationShow={false}
                        />
                        <div className='flex mt-5'>
                            <div className='flex gap-4'>
                                <Button className='btn-outline'>Add Row</Button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <Divider></Divider>

            <div className="">
                <h2 style={{ fontSize: "16px", marginBottom: "5px", }} className='font-bold'>Write Off</h2>
                <div className='grid grid-cols-2 gap-4'>
                    <InputBox
                        label="Write Off Amount (INR) "
                        name="WriteAmount"
                        inputPlaceholder="2300.84"
                    />
                </div>
            </div>
        </div>
    );
};

export default PaymentTab;
