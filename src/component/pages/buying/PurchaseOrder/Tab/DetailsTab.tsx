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
                        required
                        selectOptions={[
                            { value: 'MAT-MR-2025-0001', label: 'MAT-MR-2025-0001' },
                        ]}
                        selectPlaceholder="Series"
                    />

                    <InputBox
                        label="Date"
                        name="date"
                        required
                        inputPlaceholder="DD-MM-YYYY"
                    />

                    <div className="flex flex-col">
                        <Checkbox style={{ marginTop: "30px" }}>Apply text with holding account</Checkbox>
                        <Checkbox style={{ marginTop: "8px" }}>Is Subcontracted</Checkbox>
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

                    <SelectBox
                        label="Required By"
                        name="requiredBy"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        selectOptions={[]}
                        selectPlaceholder="Create or search"
                    />
                </div>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Accounting Dimensions" key="0">
                        <div className="grid grid-cols-3 gap-4">
                            <SelectBox
                                label="Cost Center"
                                name="costCenter"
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
                                name="project"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectPlaceholder="Project"
                                selectOptions={[]}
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
                                name="currency"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectOptions={[
                                    { value: 'Depreciation', label: 'Depreciation' },
                                ]}
                            />

                            <SelectBox
                                label="Price List"
                                name="priceList"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectOptions={[]}
                            />

                            <div>
                                <Checkbox style={{ marginTop: "30px" }}>Ignore Pricing Rule</Checkbox>
                            </div>
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <InputBox
                        label="Scan Barcode"
                        name="barcode"
                        inputPlaceholder=""
                        suffix={barcodeIcon}
                    />

                    <InputBox
                        label="Set target Warehouse"
                        name="warehouse"
                        inputPlaceholder=""
                    />
                </div>

                <CommonTableComponent
                    columns={Columns}
                    className="mb-6"
                    data={data}
                    allowInlineEdit={false}
                    onInlineEditClick={onInlineEditClick}
                    paginationShow={false}
                    allowRowSelect={true}
                />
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
                                selectPlaceholder="Select or create"
                            />

                            <SelectBox
                                label="Shipping Rule"
                                name="shippingrule"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectOptions={[
                                    { value: 'Shipping', label: 'Shipping' },
                                    { value: 'Shipping 2', label: 'Shipping 2' },
                                ]}
                            />

                            <SelectBox
                                label="Incoterm"
                                name="incoterm"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectOptions={[
                                    { value: 'Incoterm', label: 'Incoterm' },
                                    { value: 'Incoterm 2', label: 'Incoterm 2' },
                                ]}
                            />

                            <SelectBox
                                label="Purchase Taxes and Charges Template"
                                name="purchasetaxes"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                selectOptions={[
                                    { value: 'Depreciation', label: 'Depreciation' },
                                    { value: 'Depreciation 2', label: 'Depreciation 2' },
                                ]}
                                selectPlaceholder="Depreciation"
                            />

                        </div>
                        <CommonTableComponent
                            columns={Columns}
                            className="mb-6"
                            data={data}
                            allowInlineEdit={true}
                            onInlineEditClick={onInlineEditClick}
                            paginationShow={false}
                            allowRowSelect={true}
                        />
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-5">
                    <Panel header="Totals" key="0">
                        <div className="grid grid-cols-1 gap-4">
                            {/* <div className="grid grid-cols-1"></div>
                            <div className="grid grid-cols-1"></div> */}
                            <div className="grid grid-cols-3 gap-4">
                                <InputBox
                                    label="Grand Total (INR)"
                                    name="grandTotal"
                                    required={false}
                                    inputPlaceholder="0.00"
                                    validateAsNumber
                                />

                                <InputBox
                                    label="Rounded Total (INR)"
                                    name="roundedTotal"
                                    required={false}
                                    inputPlaceholder="0.00"
                                    validateAsNumber
                                />

                                <div>
                                    <Checkbox style={{ marginTop: "30px" }}>Disable Rounded Total</Checkbox>
                                </div>

                                <InputBox
                                    label="Advance Paid"
                                    name="advancePaid"
                                    required={false}
                                    inputPlaceholder="0.00"
                                    validateAsNumber
                                />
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