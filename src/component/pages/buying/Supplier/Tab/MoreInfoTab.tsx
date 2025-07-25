import SelectBox from "@/component/commons/selectbox/selectbox";
import { Checkbox, DatePicker, Divider, Form } from "antd";

const MoreInfoTab = () => {
    return (<>
        <div className="">
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Order Status</h2>
            <div className="grid grid-cols-3 gap-4">
                <SelectBox
                    label="Status"
                    name="status"
                    keyField="value"
                    valueField="label"
                    mode={false}
                    required={true}
                    selectOptions={[
                        { value: 'status-1', label: 'Status 1' },
                        { value: 'status-2', label: 'Status 2' },
                        { value: 'status-3', label: 'Status 3' },
                    ]}
                    selectPlaceholder="Select Status"
                />
            </div>
        </div>

        <Divider></Divider>

        <div className="">
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Printing Settings</h2>
            <div className="grid grid-cols-3 gap-4">
                <SelectBox
                    label="letter Head"
                    name="letterHead"
                    keyField="value"
                    valueField="label"
                    mode={false}
                    required={true}
                    selectOptions={[
                        { value: 'letter-head-1', label: 'Letter Head 1' },
                        { value: 'letter-head-2', label: 'Letter Head 2' },
                        { value: 'letter-head-3', label: 'Letter Head 3' },
                    ]}
                    selectPlaceholder="Select Letter Head"
                />

                <SelectBox
                    label="Print Heading"
                    name="printHeading"
                    keyField="value"
                    valueField="label"
                    mode={false}
                    required={true}
                    selectOptions={[
                        { value: 'print-heading-1', label: 'Print Heading 1' },
                        { value: 'print-heading-2', label: 'Print Heading 2' },
                        { value: 'print-heading-3', label: 'Print Heading 3' },
                    ]}
                    selectPlaceholder="Select Print Heading"
                />

                <SelectBox
                    label="Print Language"
                    name="printLanguage"
                    keyField="value"
                    valueField="label"
                    mode={false}
                    required={true}
                    selectOptions={[
                        { value: 'print-language-1', label: 'Print Language 1' },
                        { value: 'print-language-2', label: 'Print Language 2' },
                        { value: 'print-language-3', label: 'Print Language 3' },
                    ]}
                    selectPlaceholder="Select Print Language"
                />
                <Form.Item name="applyTDS" valuePropName="checked" style={{margin:"0px"}}>
                    <Checkbox>Group Same Item</Checkbox>
                </Form.Item>


            </div>
        </div>

        <Divider></Divider>

        <div className="">
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Auto Repeat</h2>
            <div className="grid grid-cols-3 gap-4">
                <Form.Item
                    label="From Date"
                    name="FromDate"
                    required={true}
                    className="form-item"
                >
                    <DatePicker
                        format="DD-MMM-YYYY"
                        className="date-picker"
                        placeholder="30-05-2025"
                    />
                </Form.Item>

                <Form.Item
                    label="To Date"
                    name="ToDate"
                    required={true}
                    className="form-item"
                >
                    <DatePicker
                        format="DD-MMM-YYYY"
                        className="date-picker"
                        placeholder="30-05-2025"
                    />
                </Form.Item>
            </div>
        </div>

        <Divider></Divider>

        <div className="">
            <h2 style={{ fontSize: "16px", marginBottom:"5px", }} className='font-bold'>Additional Info</h2>
            <div className="grid grid-cols-3">
                <Form.Item name="applyTDS" valuePropName="checked" style={{margin:"0px"}}>
                    <Checkbox>Is Internal Supplier</Checkbox>
                </Form.Item>
            </div>
            <div className="grid grid-cols-3">
                <SelectBox
                    label="Supplier"
                    name="supplier"
                    keyField="value"
                    valueField="label"
                    mode={false}
                    required={true}
                    selectOptions={[
                        { value: 'supplier-1', label: 'Supplier 1' },
                        { value: 'supplier-2', label: 'Supplier 2' },
                        { value: 'supplier-3', label: 'Supplier 3' },
                    ]}
                    selectPlaceholder="Select Supplier"
                />
            </div>
        </div>
    </>
    );
}

export default MoreInfoTab;