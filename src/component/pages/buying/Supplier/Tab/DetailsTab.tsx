import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { Checkbox, Col, Collapse, Divider, Form, Input } from "antd";
import { useDispatch } from "react-redux";
import { addOpenModal } from "@/redux/features/reduxData";
import CommanModal from "@/component/commons/modal/commonModal";
import { barcodeIcon } from "@/utils/icons/icons";
import TextArea from "antd/es/input/TextArea";

const DetailsTab = () => {
    const dispatch = useDispatch();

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
                    <InputBox
                        label="Supplier Name"
                        name="Name *"
                        required
                        inputPlaceholder="Supplier Name"
                    />

                    <SelectBox
                        label="Supplier Group"
                        name="SupplierGroup"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[
                            { value: 'Supplier Group', label: 'Supplier Group' },
                            { value: 'Supplier Group 2', label: 'Supplier Group 2' },
                            { value: 'Supplier Group 3', label: 'Supplier Group 3' },

                        ]}
                        selectPlaceholder="Supplier Group"
                    />
                </div>

                <div className="grid grid-cols-3 gap-4 mb-5">
                    <SelectBox
                        label="Country"
                        name="Country"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[
                            { value: 'India', label: 'India' },
                            { value: 'UK', label: 'UK' },
                            { value: 'USA', label: 'USA' },

                        ]}
                        selectPlaceholder="Country"
                    />

                    <SelectBox
                        label="Supplier Type"
                        name="Supplier Type"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required
                        selectOptions={[
                            { value: 'Supplier Type', label: 'Supplier Type' },
                            { value: 'Supplier Type 2', label: 'Supplier Type 2' },
                            { value: 'Supplier Type 3', label: 'Supplier Type 3' },

                        ]}
                        selectPlaceholder="Supplier Type"
                    />

                    <div></div>
                    <div></div>

                    <div className="flex flex-col">
                        <Checkbox>Is Transporter</Checkbox>
                    </div>
                </div>

                <Divider></Divider>
                <h2 style={{ fontSize: "16px", marginBottom: "10px", }} className='font-bold'>Defaults</h2>
                <div className="grid grid-cols-3 gap-4">
                    <SelectBox
                        label="Billing Currency"
                        name="BillingCurrency"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        selectPlaceholder="Currency"
                        selectOptions={[
                            { value: 'INR', label: 'INR' },
                            { value: 'USD', label: 'USD' },
                            { value: 'POUND', label: 'POUND' },
                        ]}
                    />

                    <SelectBox
                        label="Price List"
                        name="Price List"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        selectPlaceholder="Price List"
                        selectOptions={[
                            { value: 'List 1', label: 'List 1' },
                            { value: 'List 2', label: 'List 2' },
                            { value: 'List 3', label: 'List 3' },
                        ]}
                    />
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4">
                    <SelectBox
                        label="Default Company Bank Account"
                        name="CompanyBankAccount"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        selectPlaceholder="Bank Account"
                        selectOptions={[
                            { value: 'Company', label: 'Company' },
                            { value: 'Company 2', label: 'Company 2' },
                            { value: 'Company 3', label: 'Company 3' },
                        ]}
                    />
                </div>

                <Divider></Divider>
                <h2 style={{ fontSize: "16px", marginBottom: "10px", }} className='font-bold'>Internal Supplier</h2>
                <div className="grid grid-cols-3 gap-4">
                    <SelectBox
                        label="Company Billing Address"
                        name="CompanyBillingAddress"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        selectOptions={[
                            { value: 'Address 1', label: 'Address 1' },
                        ]}
                        selectPlaceholder="Billing Address"
                    />
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4">
                    <div>
                        <Checkbox>Is Internal Supplier</Checkbox>
                    </div>
                </div>

                <Divider></Divider>

                <h2 style={{ fontSize: "16px", marginBottom: "10px", }} className='font-bold'>More Information</h2>
                <div className="grid grid-cols-3 gap-4">
                    <Form.Item
                        label="Supplier Details"
                        name="Supplier Details"
                        className="form-item"
                        required={false}
                    >
                        <TextArea rows={9} placeholder="Details" />
                        <p>Statutory info and other general information about your<br></br> Supplier</p>
                    </Form.Item>

                    <div className="">
                        <InputBox
                            label="Website"
                            name="Website"
                            required={false}
                            inputPlaceholder="Website"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />

                        <SelectBox
                            label="Print Language"
                            name="PrintLanguage"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            selectOptions={[
                                { value: 'English', label: 'English' },
                                { value: 'Gujrati', label: 'Gujrati' },
                            ]}
                            selectPlaceholder="English"
                            style={{ marginTop: "16px" }}
                        />
                    </div>
                </div>

            </Form>

            <CommanModal
                onFinish={onFinish}
                modalOpenKey="purchaseOrderEditModal"
                className="purchase-modal-data"
                buttonText={["Make Sales Order", 'Get Items11']}
                title={"sdfdfdfdfdfdfd"}
                body={
                    <>
                        <h1>fgfgfg</h1>
                        {/* <TableEditFormData /> */}
                    </>
                }
            />

        </div>
    );
};

export default DetailsTab;