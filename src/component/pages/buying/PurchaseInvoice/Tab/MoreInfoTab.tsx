import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { Checkbox, Collapse, DatePicker, Divider, Form } from "antd";
import Panel from "antd/es/splitter/Panel";
import TextArea from "antd/lib/input/TextArea";


const MoreInfoTab = () => {
    const { Panel } = Collapse;

    return (
    <div>
        <Form layout="vertical">
            <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Invoice Status" key="0">
                        <div className="grid grid-cols-3 gap-4">
                            <SelectBox
                                label="Status"
                                name="Status"
                                keyField="value"
                                required={true}
                                valueField="label"
                                mode={false}
                                selectPlaceholder="Search "
                                selectOptions={[
                                    { value: 'Option 1', label: 'Option 1' },
                                    { value: 'Option 2', label: 'Option 2' },
                                    { value: 'Option 3', label: 'Option 3' },
                                ]}
                            />
                        </div>
                    </Panel>
            </Collapse>

            <Divider></Divider>

            <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Accounting Details " key="0">
                        <div className="grid grid-cols-3 gap-4">
                            <SelectBox
                                label="Credit To"
                                name="Credit To"
                                keyField="value"
                                required={true}
                                valueField="label"
                                mode={false}
                                selectPlaceholder="Search or create Account "
                                selectOptions={[
                                    { value: 'Search or create Account 1', label: 'Search or create Account 1' },
                                    { value: 'Search or create Account 2', label: 'Search or create Account 2' },
                                    { value: 'Search or create Account 3', label: 'Search or create Account 3' },
                                ]}
                            />

                            <SelectBox
                                label="Is Opening Entry"
                                name="Is Opening Entry"
                                keyField="value"
                                required={false}
                                valueField="label"
                                mode={false}
                                selectPlaceholder="Yes/No"
                                selectOptions={[

                                ]}
                            />
                        </div>
                    </Panel>
            </Collapse>

            <Divider></Divider>

            <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Subscription" key="0">
                        <div className="grid grid-cols-3 gap-4">
                            <SelectBox
                                label="Subscription"
                                name="Subscription"
                                keyField="value"
                                required={false}
                                valueField="label"
                                mode={false}
                                selectPlaceholder=""
                                selectOptions={[
                                ]}
                            />

                            <div>
                                <div>
                                    <Form.Item
                                        label="From Date"
                                        name="FromDate"
                                        className="form-item"
                                    >
                                        <DatePicker
                                            format="DD-MMM-YYYY"
                                            className="date-picker"
                                            placeholder="DD-MMM-YYYY"
                                        />
                                    </Form.Item>
                                </div>
                                <p className="mt-1">Start date of current invoice's period</p>
                            </div>

                            <div>
                                <div>
                                    <Form.Item
                                        label="To Date"
                                        name="ToDate"
                                        className="form-item"
                                    >
                                        <DatePicker
                                            format="DD-MMM-YYYY"
                                            className="date-picker"
                                            placeholder="DD-MMM-YYYY"
                                        />
                                    </Form.Item>
                                </div>
                                <p className="mt-1">End date of current invoice's period</p>
                            </div>
                        </div>
                    </Panel>
            </Collapse>

            <Divider></Divider>

            <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Printing Settings" key="0">
                        <div className="grid grid-cols-3 gap-4 mb-3">
                            <SelectBox
                                label="Letter Head"
                                name="LetterHead"
                                keyField="value"
                                required={true}
                                valueField="label"
                                mode={false}
                                selectPlaceholder="Search or create "
                                selectOptions={[

                                ]}
                            />

                            <SelectBox
                                label="Print Heading"
                                name="PrintHeading"
                                keyField="value"
                                required={true}
                                valueField="label"
                                mode={false}
                                selectPlaceholder=" "
                                selectOptions={[

                                ]}
                            />

                            <SelectBox
                                label="Print Language"
                                name="PrintLanguage"
                                keyField="value"
                                required={true}
                                valueField="label"
                                mode={false}
                                selectPlaceholder=" "
                                selectOptions={[

                                ]}
                            />

                            <Checkbox style={{ marginTop: "0px" }}>Use Transaction Date Exchange Rate</Checkbox>

                        </div>
                    </Panel>
            </Collapse>

             <Divider></Divider>

            <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Hold Invoice" key="0">
                        <div className="grid grid-cols-3 gap-4 mb-3">
                            <Checkbox style={{ marginTop: "30px" }}>Hold Invoice</Checkbox>

                            <div>
                                <Form.Item
                                    label="Release Date"
                                    name="ReleaseDate"
                                    className="form-item"
                                >
                                    <DatePicker
                                        format="DD-MMM-YYYY"
                                        className="date-picker"
                                        placeholder="DD-MMM-YYYY"
                                    />
                                </Form.Item>
                            </div>

                            <InputBox
                                label="Reason For Putting On Hold"
                                name="ReasonPutting"
                                inputPlaceholder="Text area"
                            />
                        </div>
                    </Panel>
            </Collapse>

            <Divider></Divider>

            <Collapse defaultActiveKey={['0']} className="ant-collapse mt-5 mb-3">
                    <Panel header="Additional Info" key="0">
                        <div className="grid grid-cols-3 gap-4 mb-3">
                            <div>
                            <Checkbox style={{ marginTop: "0px" }}>Is Internal Supplier</Checkbox>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-3">
                            <SelectBox
                                label="Supplier Group"
                                name="SupplierGroup"
                                keyField="value"
                                required={false}
                                valueField="label"
                                mode={false}
                                selectPlaceholder="Search or create"
                                selectOptions={[
                                ]}
                            />

                            <div>
                                <Form.Item
                                    label="Release Date"
                                    name="ReleaseDate"
                                    className="form-item"
                                >
                                    <TextArea
                                        rows={5}
                                    />
                                </Form.Item>
                            </div>
                        </div>
                    </Panel>
            </Collapse>
        </Form>
    </div>
    );
}

export default MoreInfoTab;