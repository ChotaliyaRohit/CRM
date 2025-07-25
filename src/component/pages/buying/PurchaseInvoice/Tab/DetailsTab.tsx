import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { Button, Checkbox, Col, Collapse, Divider, Form, Row } from "antd";
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useDispatch } from "react-redux";
import { addOpenModal } from "@/redux/features/reduxData";
import Panel from "antd/es/splitter/Panel";
import CommanModal from "@/component/commons/modal/commonModal";
import TableEditFormData from "../TableEditFormData/TableEditFormData";
import { barcodeIcon } from "@/utils/icons/icons";
import { EditOutlined } from "@ant-design/icons";

const DetailsTab = () => {
    const dispatch = useDispatch();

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
        dispatch(addOpenModal('purchaseOrderEditModal'));
    };

    const onInlineEditClick = async (updatedRecord: any) => {
        console.log('Inline edit clicked for record:', updatedRecord);
        dispatch(addOpenModal('purchaseOrderEditModal'));
    };

    const { Panel } = Collapse;

    const onFinish = () => {
        // dispatch(addOpenModal('commanModal'));
    };
    return (
        <div>
            <Form layout="vertical">
                <div className="grid grid-cols-3 gap-4 mb-5">
                    <SelectBox
                        label="Series"
                        name="series"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={true}
                        selectOptions={[
                            { value: 'MAT-MR-2025-0001', label: 'MAT-MR-2025-0001' },
                        ]}
                        selectPlaceholder="MAT-MR-2025-0001"
                    />

                    <InputBox
                        label="Date"
                        name="date"
                        required
                        inputPlaceholder="DD-MM-YYYY"
                    />

                    <div className="flex gap-4">
                        <div className="">
                            <Checkbox style={{ marginTop: "25px" }}>Is Paid</Checkbox>
                            <Checkbox style={{ marginTop: "6px" }}>Apply Tax Withholding Amount</Checkbox>
                        </div>
                        <div>
                            <Checkbox style={{ marginTop: "25px" }}>Is Return (Debit Note)</Checkbox>
                        </div>
                    </div>

                    <SelectBox
                        label="Supplier"
                        name="supplier"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[]}
                        selectPlaceholder="Create or search"
                    />

                    <div>
                        <SelectBox
                            label="Posting Time"
                            name="PostingTime"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            selectOptions={[]}
                            selectPlaceholder="21:06:26"
                        />
                        <Checkbox style={{ marginTop: "10px" }}>Edit posting date and time</Checkbox>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <SelectBox
                            label="Company"
                            name="Company"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            selectOptions={[
                                { value: 'MAT-MR-2025-0001', label: 'MAT-MR-2025-0001' },
                                { value: 'MAT-MR-2025-0002', label: 'MAT-MR-2025-0002' },
                                { value: 'MAT-MR-2025-0003', label: 'MAT-MR-2025-0003' },
                            ]}
                            selectPlaceholder=""
                        />

                        <InputBox
                            label="Due Date"
                            name="DueDate"
                            required
                            inputPlaceholder=""
                        />
                    </div>
                </div>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Supplier Invoice " key="0">
                        <div className="grid grid-cols-3 gap-4">
                            <InputBox
                                label="Supplier Invoice No"
                                name="SupplierInvoiceNo"
                                required={true}
                                inputPlaceholder="087ASDFG432"
                            />

                            <InputBox
                                label="Supplier Invoice Date"
                                name="SupplierInvoiceDate"
                                required={true}
                                inputPlaceholder=""
                            />
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Accounting Dimensions" key="0">
                        <div className="grid grid-cols-3 gap-4">
                            <SelectBox
                                label="Cost Cener"
                                name="Cost Cener"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectPlaceholder="Depreciation"
                                selectOptions={[
                                    { value: 'Depreciation', label: 'Depreciation' },
                                ]}
                            />

                            <SelectBox
                                label="Project"
                                name="Project"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectPlaceholder=""
                                selectOptions={[
                                    { value: 'Project', label: 'Project' },
                                    { value: 'Project 2', label: 'Project 2' },
                                ]}
                            />
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Currency and Price List" key="0">
                        <div className="grid grid-cols-3 gap-4">
                            <SelectBox
                                label="Currency"
                                name="Currency"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectPlaceholder="USD"
                                selectOptions={[
                                    { value: 'USD', label: 'USD' },
                                    { value: 'INR', label: 'INR' },
                                    { value: 'CUSD', label: 'CUSD' },
                                ]}
                            />

                            <SelectBox
                                label="Price List"
                                name="Price List"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectPlaceholder=""
                                selectOptions={[
                                    { value: 'Price List', label: 'Price List' },
                                    { value: 'Price List 2', label: 'Price List 2' },
                                ]}
                            />

                            <Checkbox style={{ marginTop: "10px" }}>Ignore Pricing Rule</Checkbox>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-3">
                            <Checkbox style={{ marginTop: "10px" }}>Use Transaction Date Exchange Rate</Checkbox>
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Items" key="0">
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <InputBox
                                label="Scan Barcode"
                                name="barcode"
                                inputPlaceholder=""
                                suffix={barcodeIcon}
                            />

                            <div className="flex gap-4">
                                <Checkbox style={{ marginTop: "30px" }}>Update Stock</Checkbox>
                                <Checkbox style={{ marginTop: "30px" }}>Is Subcontracted</Checkbox>
                            </div>
                        </div>

                        <div>
                            <CommonTableComponent
                                columns={Columns}
                                data={data}
                                allowInlineEdit={false}
                                allowRowSelect={true} // Enable row selection
                                paginationShow={false}
                            />
                            <div className='flex mt-5 justify-between'>
                                <div className='flex gap-4'>
                                    <Button className='btn-outline'>Add Row</Button>
                                    <Button className='btn-outline'>Add Multiple</Button>
                                </div>

                                <div className='flex gap-4'>
                                    <Button className='btn-outline'>Download</Button>
                                    <Button className='btn-outline'>Upload</Button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 flex justify-between single-form-item">
                            <InputBox
                                label="Total Qty."
                                name="TotalQty"
                                inputPlaceholder="Total Qty."
                            />

                            <InputBox
                                label="Total INR"
                                name="TotalINR"
                                inputPlaceholder="1300.09"
                            />
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Taxes and Charges" key="0">
                        <div className="grid grid-cols-3 gap-4 mb-5">
                            <SelectBox
                                label="Tax Category"
                                name="taxcategory"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectOptions={[
                                    { value: 'Tax Category', label: 'Tax Category' },
                                    { value: 'Tax Category 2', label: 'Tax Category 2' },
                                ]}
                                selectPlaceholder="Depreciation"
                            />

                            <InputBox
                                label="Shipping Rule"
                                name="ShippingRule"
                                required
                                inputPlaceholder=""
                            />

                            <InputBox
                                label="Incoterm"
                                name="Incoterm"
                                required
                                inputPlaceholder=""
                            />

                            <InputBox
                                label="Purchase Taxes and Charges Template"
                                name="Taxes"
                                required
                                inputPlaceholder="Depreciation"
                            />
                        </div>
                        <div>
                            <CommonTableComponent
                                columns={Columns}
                                data={data}
                                allowInlineEdit={true}
                                allowRowSelect={true} // Enable row selection
                                paginationShow={false}
                            />
                            <div className='flex mt-5'>
                                <div className='flex gap-4'>
                                    <Button className='btn-outline'>Add Row</Button>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="mt-5 mb-3 flex justify-end single-form-item">
                                <div className="grid grid-cols-1 gap-4 w-full justify-end">
                                    <InputBox
                                        label="Taxes and Charges Added (INR)"
                                        name="TaxesCharges"
                                        inputPlaceholder="1300.09"
                                    />

                                    <InputBox
                                        label="Taxes and Charges Deducted (INR)"
                                        name="TaxesCharges"
                                        inputPlaceholder="1300.09"
                                    />
                                    <InputBox
                                        label="Total Taxes and Charges (INR)"
                                        name="TotalTaxes"
                                        inputPlaceholder="1300.09"
                                    />
                                </div>
                            </div>
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-5">
                    <Panel header="Totals" key="0">
                        <div>
                            <div className="mt-1 mb-3 flex justify-end single-form-item">
                                <div className="grid grid-cols-1 gap-4 w-full justify-end">
                                    <InputBox
                                        label="Grand Total (INR)"
                                        name="GrandTotal"
                                        inputPlaceholder="1300.09"
                                    />

                                    <div>
                                        <InputBox
                                            label="Rounding Adjustment (INR)"
                                            name="RoundingAdjustment"
                                            inputPlaceholder="1300.09"
                                        />
                                        <Checkbox style={{ margin: "10px 0 20px 0" }}>Use Company Default Round Off Cost Center</Checkbox>
                                    </div>
                                    <InputBox
                                        label="Rounded Total (INR)"
                                        name="RoundedTotal"
                                        inputPlaceholder="1300.09"
                                    />
                                    <InputBox
                                        label="Total Advance (INR)"
                                        name="Total Advance"
                                        inputPlaceholder="1300.09"
                                    />
                                </div>
                            </div>
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-5">
                    <Panel header="Additional Discount" key="0">
                        {/* <h2 className="" style={{ fontSize: '18px', fontWeight: '600' }}>Additional Discount</h2> */}
                        <div className="grid grid-cols-3 gap-4 mb-1">
                            <SelectBox
                                label="Apply Additional Discount On"
                                name="discountOn"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                required={false}
                                selectOptions={[
                                    { value: 'grandTotal', label: 'Grand Total' },
                                    { value: 'netTotal', label: 'Net Total' },
                                ]}
                                selectPlaceholder="Select"
                            />

                            <InputBox
                                label="Additional Discount Percentage"
                                name="discountPercentage"
                                required={false}
                                inputPlaceholder="0"
                                validateAsNumber
                            />

                            <InputBox
                                label="Additional Discount Amount (INR)"
                                name="discountAmount"
                                required={false}
                                inputPlaceholder="0.00"
                                validateAsNumber
                            />
                        </div>
                    </Panel>
                </Collapse>

            </Form>

            <CommanModal
                onFinish={onFinish}
                modalOpenKey="purchaseOrderEditModal"
                className="purchase-modal-data"
                buttonText={["Make Sales Order", 'Get Items11']}
                title={"sdfdfdfdfdfdfd"}
                body={
                    <>
                        <TableEditFormData />
                    </>
                }
            />

        </div>
    );
};

export default DetailsTab;