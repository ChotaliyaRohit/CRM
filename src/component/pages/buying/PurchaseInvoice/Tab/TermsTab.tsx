import React from 'react';
import SelectBox from "@/component/commons/selectbox/selectbox";
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { Button, Divider } from 'antd';
import { EditOutlined } from '@ant-design/icons';

const TermsTab = () => {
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
                <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Payment Terms</h2>
                <div className='grid grid-cols-3 gap-4'>
                    <SelectBox
                        label="Payment Terms Template"
                        name="paymentTermsTemplate"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={false}
                        selectOptions={[
                            { value: 'Template', label: 'Template' },
                            { value: 'Template 2', label: 'Template 2' },
                        ]}
                        selectPlaceholder="Search or create"
                    />
                </div>
                <div className='mt-5'>
                    <CommonTableComponent
                        columns={Columns}
                        data={data}
                        allowInlineEdit={true}
                        allowRowSelect={true} // Enable row selection
                        paginationShow={false}
                    />
                    <div className='flex mt-5 justify-between'>
                        <div className='flex gap-4'>
                            <Button className='btn-outline'>Add Row</Button>
                        </div>
                    </div>
                </div>

            </div>

            <Divider></Divider>

            <div className="">
                <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Payment Terms</h2>
                <div className='grid grid-cols-2 gap-4'>
                    <SelectBox
                        label="Terms"
                        name="terms"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={false}
                        selectOptions={[
                            { value: 'DDFG-5230', label: 'DDFG-5230' },
                            { value: 'R96RTHJ-250IOPole-2', label: 'RTHJ-250IOP9-2' },
                        ]}
                        selectPlaceholder="Terms"
                    />
                </div>
                <div className='grid grid-cols-2 gap-4 mt-5'>
                <div className=''>
                    <label style={{fontWeight:"600", height:"32px", display:"inline-flex", maxWidth:"100%", alignItems:"center"}}>Terms and Condition Content</label>
                    <CKEditorField
                        name="termsContent"
                        label=""
                        placeholder="Terms"
                    />
                </div>
                </div>
            </div>
        </div>
    );
};

export default TermsTab;
