"use client"
import React, { useState } from 'react'
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { barcodeIcon, dltIcon, importIcon } from '@/utils/icons/icons';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, DatePicker, Form, Input } from 'antd';
import FilterModal from '@/component/commons/modal/FilterModal';
import { useDispatch } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import TextArea from 'antd/es/input/TextArea';
import InputBox from '@/component/commons/commonInput/Input';

const DetailsTab = () => {
    const dispatch = useDispatch();
    const [count, setCount] = useState(2);

    const data = Array.from({ length: count }, (_, i) => ({
        key: `${i + 1}`,
        itemCode: `MAT-MR-2025-0001 ${i + 1}`,
        requiredBy: `3${i}-05-2025`,
        quantity: `${250 * i}`,
        warehouse: i % 2 === 0 ? 'Stores-S' : 'Stores-P',
        id: `MAT-MR-2025-${String(i + 1).padStart(4, '0')}`,
    }));


    const Columns = [
        {
            title: 'No.',
            dataIndex: 'key',
            key: 'key',
        },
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

    ];
    const onInlineEditClick = async (updatedRecord: any) => {
        dispatch(addOpenModal('filterModal'));
    };
    const handleAddRow = () => {
        setCount(prevCount => prevCount + 1);
    };


    return (
        <>
            <Form layout="vertical">
                <div className='grid grid-cols-2 gap-4'>
                    <div>
                        <SelectBox
                            label="Series"
                            name="series"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={false}
                            selectOptions={[
                                { value: 'RTHJ-250IOP', label: 'RRTHJ-250IOP' },
                                { value: 'R96RTHJ-250IOPole-2', label: 'RTHJ-250IOP9-2' },
                            ]}
                            selectPlaceholder="Series"
                        />

                    </div>
                    <div>
                        <Form.Item
                            label="Transaction Date"
                            name="transactionDate"
                            className="form-item"
                        >
                            <DatePicker
                                format="DD-MMM-YYYY"
                                className="date-picker"
                                placeholder="Transaction Date"
                            />
                        </Form.Item>
                    </div>

                    <div>
                        <SelectBox
                            label="Purpose"
                            name="Purpose"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={false}
                            selectOptions={[
                                { value: 'Consumption', label: 'Consumption' },
                                { value: 'Transfer', label: 'Transfer' },
                            ]}
                            selectPlaceholder="Purpose"
                        />
                    </div>

                    <div>
                        <Form.Item
                            label="Required By"
                            name="RequiredBy"
                            className="form-item"
                        >
                            <DatePicker
                                format="DD-MMM-YYYY"
                                className="date-picker"
                                placeholder="Required By"
                            />
                        </Form.Item>

                    </div>
                </div>

                <h2 style={{ margin: "20px 0 10px 0", fontSize: "16px" }} className='font-semibold'>Items</h2>

                <div className='flex justify-between' style={{ marginBottom: "20px", }}>
                    <div className='w-full' style={{ maxWidth: "350px" }}>
                        <Form.Item label="Scan Barcode" className='form-item'>
                            <Input suffix={barcodeIcon} />
                        </Form.Item>
                    </div>
                    <div className='w-full' style={{ maxWidth: "350px" }}>
                        <Form.Item label="Set Target Warehouse" className='form-item'>
                            <Input disabled />
                        </Form.Item>
                    </div>
                </div>


                <CommonTableComponent
                    columns={Columns}
                    data={data}
                    allowInlineEdit={true}
                    onInlineEditClick={onInlineEditClick}
                    allowRowSelect={true} // Enable row selection
                />
                <FilterModal
                    className="edit-modal"
                    title="Editing Row #1"
                    body={
                        <div className="p-5 shadow-md">
                            <div className="flex justify-end items-center filter-top-content">
                                {/* <h2 className="text-lg font-bold">Editing Row #1</h2> */}
                                <div className="flex gap-3">
                                    <Button className='btn-outline'>{dltIcon}</Button>
                                    <Button className='btn-outline'>Insert Below</Button>
                                    <Button className='btn-outline'>Insert Above</Button>
                                    <Button className='btn-outline'>Duplicate</Button>
                                    <Button className='btn-outline'>Move</Button>
                                </div>
                            </div>

                            <Form layout="vertical" className=''>
                                {/* Top Row */}
                                <div className="grid grid-cols-3 gap-4">

                                    <SelectBox
                                        label="Item Code"
                                        name="ItemCode"
                                        keyField="value"
                                        valueField="label"
                                        mode={false}
                                        required={true}
                                        selectOptions={[
                                            { value: 'MAT-MR-2025-0001', label: 'Role-1' },
                                            { value: 'MAT-MR-2025-0002', label: 'Role-2' },
                                            { value: 'MAT-MR-2025-0003', label: 'Role-3' },
                                        ]}
                                        selectPlaceholder="MAT-MR-2025-0001"
                                    />

                                    <Form.Item
                                        label="Required By"
                                        name="RequiredBy"
                                        required={true}
                                        className="form-item"
                                    >
                                        <DatePicker
                                            format="DD-MMM-YYYY"
                                            className="date-picker"
                                            placeholder="30-05-2025"
                                        />
                                    </Form.Item>

                                    <InputBox
                                        label="Item Name"
                                        name="itemName"
                                        required
                                        inputPlaceholder="First name"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={20}
                                    />

                                </div>

                                <div>
                                    <Form.Item
                                        label="Description"
                                        name="description"
                                        className="mt-4 form-item"
                                        required
                                    >
                                        <TextArea rows={3} placeholder="Description" />
                                    </Form.Item>
                                </div>

                                <div className="mt-6">
                                    <h2 className="text-lg font-bold grid-title">Quantity and Warehouse</h2>

                                    <div className="grid grid-cols-3 gap-4">
                                        <InputBox
                                            label="Quantity"
                                            name="Quantity"
                                            required
                                            inputPlaceholder="230"
                                            validateAsNumber={false}
                                            validateAsString={false}
                                            max={20}
                                        />

                                        <SelectBox
                                            label="UOM"
                                            name="UOM"
                                            keyField="value"
                                            valueField="label"
                                            mode={false}
                                            required={true}
                                            selectOptions={[
                                                { value: 'UOM-1', label: 'UOM-1' },
                                                { value: 'UOM-2', label: 'UOM-2' },
                                                { value: 'UOM-3', label: 'UOM-3' },
                                            ]}
                                            selectPlaceholder="mm"
                                        />

                                        <InputBox
                                            label="Stock UOM"
                                            name="StockUOM"
                                            required
                                            inputPlaceholder="mm - By default selected"
                                            validateAsNumber={false}
                                            validateAsString={false}
                                            max={20}
                                        />

                                        <InputBox
                                            label="UOM Conversion Factor"
                                            name="UOMConversionFactor"
                                            required
                                            inputPlaceholder="1.00 - Text field - add numeric values"
                                            validateAsNumber={false}
                                            validateAsString={false}
                                            max={20}
                                        />

                                        <SelectBox
                                            label="Target Warehouse"
                                            name="TargetWarehouse"
                                            keyField="value"
                                            valueField="label"
                                            mode={false}
                                            required={true}
                                            selectOptions={[
                                                { value: 'Stores-S', label: 'Stores-S' },
                                                { value: 'Stores-S', label: 'Stores-S' },
                                                { value: 'Stores-S', label: 'Stores-S' },
                                            ]}
                                            selectPlaceholder="Stores-S"
                                        />

                                        <InputBox
                                            label="Rate"
                                            name="rate"
                                            required
                                            inputPlaceholder="200.04"
                                            validateAsNumber={false}
                                            validateAsString={false}
                                            max={20}
                                        />

                                        <InputBox
                                            label="Amount"
                                            name="Amount"
                                            required
                                            inputPlaceholder="200.04"
                                            validateAsNumber={false}
                                            validateAsString={false}
                                            max={20}
                                        />
                                    </div>
                                </div>
                            </Form>
                        </div>
                    }
                />


                <div className='flex justify-between'>
                    <div className='flex gap-4'>
                        <Button className='btn-outline' onClick={handleAddRow}>Add Row</Button>

                        <Button className='btn-main'>Add Multiple</Button>
                    </div>
                    <div className='flex gap-4'>
                        <Button icon={<DownloadOutlined />} className="btn-outline">Download</Button>
                        <Button icon={importIcon} className="btn-outline">
                            Upload
                        </Button>
                    </div>
                </div>
            </Form>
        </>
    )
}
export default DetailsTab;