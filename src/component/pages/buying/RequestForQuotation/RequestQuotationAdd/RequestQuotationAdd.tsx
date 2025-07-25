import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { Button, Checkbox, Col, Collapse, Divider, Form, message, Row } from "antd";
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { useDispatch } from "react-redux";
import { addOpenModal } from "@/redux/features/reduxData";
import Panel from "antd/es/splitter/Panel";
import CommanModal from "@/component/commons/modal/commonModal";
import { dltIcon } from "@/utils/icons/icons";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import Datepicker from "@/component/commons/commondatepicker/datepicker";
import CKEditorField from "@/component/commons/CKEditor/CKEditorField";
import { RequestQuotationColumn } from "@/component/columns/Buying/RequestQuotationColumn";
import { RequestQuotationItemColumn } from "@/component/columns/Buying/RequestQuotationItemColumn";

const RequestQuotationAdd = () => {
    const dispatch = useDispatch();

    const data = Array.from({ length: 2 }, (_, i) => ({
        key: `${i + 1}`,
        supplier: `Supplier ${i + 1}`,
        contact: `Contact ${i + 1}`,
        email: `supplier${i + 1}@gmail.com`,
        sendEmail: i % 2 === 0 ? 'Yes' : 'No',
        id: `MAT-MR-2025-${String(i + 1).padStart(4, '0')}`,
    }));


    const onhandleEdit = (record: any) => {
        dispatch(addOpenModal('request-quatation-supplier-item-modal'));
    };

    const onhandleView = (record: any) => {
        message.success('Successfully View')
    };
    const onhandleDelete = (record: any) => {
        message.success('Successfully Deleted')
    };
    // ****************************Item Table Colums Click Event*******************************************
    const onhandleItemsEdit = (record: any) => {
        dispatch(addOpenModal('requestforquotationItemModal'));
    };
    const onhandleItemsView = (record: any) => {
        message.success('Successfully View')
    };
    const onhandleItemsDelete = (record: any) => {
        message.success('Successfully Deleted')
    };
    // ******************Preview Email Templet******************************
    const onhandlePreviewemailTemplet = () => {
        dispatch(addOpenModal('preview-email-templet'));
    }


    const onInlineEditClick = async (updatedRecord: any) => {
        console.log('Inline edit clicked for record:', updatedRecord);
        dispatch(addOpenModal('request-quatation-supplier-item-modal'));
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

                    <Datepicker
                        label="Date"
                        name="date"
                        required={true}
                        showTime={false}
                        format="DD-MMM-YYYY"
                        placeholder="24-05-2025"
                    />

                    <Datepicker
                        label="Company Billing Address"
                        name="date"
                        required={false}
                        showTime={false}
                        format="DD-MMM-YYYY"
                        placeholder="24-05-2025"
                    />

                    <SelectBox
                        label="Supplier"
                        name="supplier"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={true}
                        selectOptions={[]}
                        selectPlaceholder="Create or search"
                    />

                    <Datepicker
                        label="Required Date"
                        name="requestDate"
                        required={true}
                        showTime={false}
                        format="DD-MMM-YYYY HH:mm"
                        placeholder="Create or search"
                    />

                    <SelectBox
                        label="Status"
                        name="status"
                        keyField="value"
                        valueField="label"
                        required={true}
                        mode={false}
                        selectOptions={[{
                            value: 'open',
                            label: 'Open'
                        }, {
                            value: 'closed',
                            label: 'Closed'
                        }]}
                        selectPlaceholder="Create or search"
                    />
                </div>


                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Suppliers" key="0">
                        <div className="mb-2">
                            <CommonTableComponent
                                columns={RequestQuotationColumn(onhandleEdit, onhandleView, onhandleDelete)}
                                className="mb-6"
                                data={data}
                                allowInlineEdit={false}
                                onInlineEditClick={onInlineEditClick}
                                paginationShow={false}
                                allowRowSelect={true}
                            />
                            <Button className="btn-outline">
                                Add Row
                            </Button>
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Items" key="0">
                        <div className="mb-2">
                            <CommonTableComponent
                                columns={RequestQuotationItemColumn(onhandleItemsEdit, onhandleItemsView, onhandleItemsDelete)}
                                className="mb-6"
                                data={data}
                                allowInlineEdit={false}
                                onInlineEditClick={onInlineEditClick}
                                paginationShow={false}
                                allowRowSelect={true}
                            />
                            <div className="flex gap-4">
                                <Button className="btn-outline">
                                    Add Row
                                </Button>
                                <Button className="btn-outline">
                                    Add Multiple
                                </Button>
                            </div>
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Email Details" key="0">
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <InputBox
                                    label="Tax Category"
                                    name="TaxCategory"
                                    isTextArea={true}
                                    inputPlaceholder="Depreciation"
                                />
                                <Button className="btn-outline mt-4">{<PlusOutlined />}Create a email template</Button>
                            </div>
                            <div>
                                <Button className="btn-main mt-7" onClick={onhandlePreviewemailTemplet}>Preview Email Template</Button>
                            </div>
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-5">
                    <Panel header="Terms and Conditions" key="0">
                        <div className="grid grid-cols-2 gap-4 mb-1">
                            <SelectBox
                                label="Incoterm"
                                name="Incoterm"
                                keyField="value"
                                valueField="label"
                                mode={false}
                                required={false}
                                selectOptions={[
                                    { value: 'MAT-MR-2025-0001', label: 'MAT-MR-2025-0001' },
                                    { value: 'netTotal', label: 'Net Total' },
                                ]}
                                selectPlaceholder="MAT-MR-2025-0001"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <InputBox
                                label="Terms"
                                name="Terms"
                                required={false}
                                inputPlaceholder="MAT-MR-2025-0001"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className='form-item'>
                                <CKEditorField
                                    name="termsContent"
                                    label="Terms and Condition Content"
                                    placeholder="MAT-MR-2025-0001"
                                />
                            </div>
                        </div>
                    </Panel>
                </Collapse>

                <Divider></Divider>

                <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-5">
                    <Panel header="Printing Settings" key="0">
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <InputBox
                                label="Print Heading"
                                name="PrintHeading"
                                required={false}
                                inputPlaceholder=""
                            />

                            <InputBox
                                label="Letter Head"
                                name="LetterHead"
                                required={false}
                                inputPlaceholder=""
                            />
                        </div>
                    </Panel>
                </Collapse>
            </Form>

            <CommanModal
                onFinish={onFinish}
                modalOpenKey="request-quatation-supplier-item-modal"
                className="purchase-modal-data"
                buttonText={["Make Sales Order", 'Get Items11']}
                title={`Editing Row #1`}
                body={
                    <>
                        <div className="p-5 shadow-md">
                            <div className="flex justify-end items-center filter-top-content mb-4">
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
                                <div className="grid grid-cols-3 gap-4">
                                    <SelectBox
                                        label="Supplier"
                                        name="ItemCode"
                                        keyField="value"
                                        valueField="label"
                                        mode={false}
                                        required={true}
                                        selectOptions={[
                                            { value: 'MAT-MR-2025-0001', label: 'Supplier-1' },
                                            { value: 'MAT-MR-2025-0002', label: 'Supplier-2' },
                                            { value: 'MAT-MR-2025-0003', label: 'Supplier-3' },
                                        ]}
                                        selectPlaceholder="Please Select Supplier"
                                    />
                                    <InputBox
                                        label="Email Id"
                                        name="emailid"
                                        required
                                        inputPlaceholder="Email Address"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={20}
                                    />
                                    <InputBox
                                        label="Contact"
                                        name="emailid"
                                        required
                                        inputPlaceholder="Contact"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={20}
                                    />
                                    <Form.Item name="applyTDS" valuePropName="checked">
                                        <Checkbox style={{ marginTop: "30px" }}>Send Email</Checkbox>
                                    </Form.Item>
                                </div>
                            </Form>
                        </div>
                    </>
                }
            />
            {/* *************************Preview Email Templet********************************** */}
            {/* dispatch(addOpenModal('preview-email-templet')); */}
            {/* *********************Request For Quatatiion Item Modal********************** */}
            <CommanModal
                onFinish={onFinish}
                modalOpenKey="requestforquotationItemModal"
                className="purchase-modal-data"
                buttonText={["Make Sales Order", 'Get Items11']}
                title={`Editing Row #1`}
                body={
                    <>
                        <div className="p-5 shadow-md">
                            <div className="flex justify-end items-center filter-top-content mb-4">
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
                                <div className="grid grid-cols-3 gap-4">
                                    <SelectBox
                                        label="Item Code"
                                        name="ItemCode"
                                        keyField="value"
                                        valueField="label"
                                        mode={false}
                                        required={true}
                                        selectOptions={[
                                            { value: 'MAT-MR-2025-0001', label: 'Item Code-1' },
                                            { value: 'MAT-MR-2025-0002', label: 'Item Code-2' },
                                            { value: 'MAT-MR-2025-0003', label: 'Item Code-3' },
                                        ]}
                                        selectPlaceholder="Please Select Item Code"
                                    />
                                    <InputBox
                                        label="Item Name"
                                        name="emailid"
                                        required
                                        inputPlaceholder="Email Address"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={20}
                                    />
                                    <InputBox
                                        label="Decription"
                                        name="emailid"
                                        required
                                        isTextArea={true}
                                        inputPlaceholder="Contact"
                                        validateAsNumber={false}
                                        validateAsString={false}
                                        max={20}
                                    />
                                    <InputBox
                                        label="Quantity"
                                        name="quantity"
                                        required
                                        inputPlaceholder="Quntity"
                                        validateAsNumber={true}
                                        validateAsString={false}
                                        max={20}
                                    />
                                    <SelectBox
                                        label="UMO"
                                        name="umo"
                                        keyField="value"
                                        valueField="label"
                                        mode={false}
                                        required={true}
                                        selectOptions={[
                                            { value: 'MAT-MR-2025-0001', label: 'Item Code-1' },
                                            { value: 'MAT-MR-2025-0002', label: 'Item Code-2' },
                                            { value: 'MAT-MR-2025-0003', label: 'Item Code-3' },
                                        ]}
                                        selectPlaceholder="Please Select UMO"
                                    />
                                    <InputBox
                                        label="UOM Conversion Factor"
                                        name="quantity"
                                        required
                                        inputPlaceholder="UOM conversion factor"
                                        validateAsNumber={true}
                                        validateAsString={false}
                                        max={20}
                                    />
                                    <InputBox
                                        label="Qty As Per Stock UOM"
                                        name="quantity"
                                        required
                                        inputPlaceholder="Qty as per Stock UOM "
                                        validateAsNumber={true}
                                        validateAsString={false}
                                        max={20}
                                    />

                                    <SelectBox
                                        label="Warehouse"
                                        name="Warehouse"
                                        keyField="value"
                                        valueField="label"
                                        mode={false}
                                        required={true}
                                        selectOptions={[
                                            { value: 'MAT-MR-2025-0001', label: 'Item Code-1' },
                                            { value: 'MAT-MR-2025-0002', label: 'Item Code-2' },
                                            { value: 'MAT-MR-2025-0003', label: 'Item Code-3' },
                                        ]}
                                        selectPlaceholder="Please Select Warehouse"
                                    />
                                    <SelectBox
                                        label="Project"
                                        name="Project"
                                        keyField="value"
                                        valueField="label"
                                        mode={false}
                                        required={true}
                                        selectOptions={[
                                            { value: 'MAT-MR-2025-0001', label: 'Item Code-1' },
                                            { value: 'MAT-MR-2025-0002', label: 'Item Code-2' },
                                            { value: 'MAT-MR-2025-0003', label: 'Item Code-3' },
                                        ]}
                                        selectPlaceholder="Please Select Project"
                                    />


                                </div>
                            </Form>
                        </div>
                    </>
                }
            />


        </div>
    );
};

export default RequestQuotationAdd;