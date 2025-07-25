import React from 'react';
import { Form, Input, Select, Button, Row, Col, DatePicker, Divider, Checkbox } from 'antd';
import SelectBox from '@/component/commons/selectbox/selectbox';
import InputBox from '@/component/commons/commonInput/Input';
import TextArea from 'antd/es/input/TextArea';
import { dltIcon } from '@/utils/icons/icons';

const TableEditFormData = () => {
    return (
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

                    <Form.Item
                        label="Expected delivery date"
                        name="ExpectedDeliveryDate"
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

                <Divider></Divider>

                <div className="">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>Description Section</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <Form.Item
                            label="Description"
                            name="description"
                            className="form-item"
                            required
                        >
                            <TextArea rows={3} placeholder="Description" />
                        </Form.Item>

                        <InputBox
                            label="HSN/SAC"
                            name="HSN_SAC"
                            required
                            inputPlaceholder="HSN/SAC"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <Form.Item name="is_disabled" valuePropName="checked">
                            <Checkbox style={{marginTop:"30px"}}>Is Ineligible</Checkbox>
                        </Form.Item>
                    </div>
                </div>

                <Divider></Divider>

                <div className="">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>Quantity and Rate</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <InputBox
                            label="Quantity"
                            name="Quantity"
                            required
                            inputPlaceholder="Quantity"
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
                        <InputBox
                            label="Qty Stock UOM"
                            name="QtyInStockUOM"
                            required
                            inputPlaceholder="Qty in stock UOM "
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                    </div>
                </div>

                <Divider></Divider>

                <div className="grid grid-cols-3 gap-4">
                    <InputBox
                        label="Price list rate"
                        name="Pricelistrate"
                        required
                        inputPlaceholder="Price list rate"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={20}
                    />
                    <InputBox
                        label="Last purchase"
                        name="Lastpurchase"
                        required
                        inputPlaceholder="Last purchase"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={20}
                    />
                </div>

                <Divider></Divider>

                <div className="">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>Discount and Margin</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <InputBox
                            label="Rate"
                            name="rate"
                            required
                            inputPlaceholder="Rate"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="Amount"
                            name="Amount"
                            required
                            inputPlaceholder="Amount"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="Item Tax Template"
                            name="itemTaxTemplate"
                            required
                            inputPlaceholder="Select or create"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="Rate of stock (INR)"
                            name="rateOfStock"
                            required
                            inputPlaceholder="Auto calculated"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <Form.Item name="applyTDS" valuePropName="checked">
                            <Checkbox style={{marginTop:"30px"}}>Apply TDS</Checkbox>
                        </Form.Item>
                    </div>

                </div>

                <Divider></Divider>

                <div className="grid grid-cols-3 gap-4">
                    <InputBox
                        label="Net rate"
                        name="netRate"
                        required
                        inputPlaceholder="Net rate"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={20}
                    />
                    <InputBox
                        label="Net Amount"
                        name="netAmount"
                        required
                        inputPlaceholder="Net Amount"
                        validateAsNumber={false}
                        validateAsString={false}
                        disabled={true}
                        max={20}
                    />
                    <InputBox
                        label="Taxable Value "
                        name="taxableValue"
                        required
                        inputPlaceholder="Taxable Value"
                        validateAsNumber={false}
                        validateAsString={false}
                        disabled={true}
                        max={20}
                    />
                </div>

                <Divider></Divider>

                <div className="">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>GST Details</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <InputBox
                            label="IGST Rate"
                            name="igstRate"
                            required
                            inputPlaceholder="IGST Rate"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="IGST Amount"
                            name="igstAmount"
                            required
                            inputPlaceholder="IGST Amount"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="CGST Rate"
                            name="cgstRate"
                            required
                            inputPlaceholder="CGST Rate"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="CGST Amount"
                            name="cgstAmount"
                            required
                            inputPlaceholder="CGST Amount"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="SGST Rate"
                            name="sgstRate"
                            required
                            inputPlaceholder="SGST Rate"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="SGST Amount"
                            name="sgstAmount"
                            required
                            inputPlaceholder="SGST Amount"
                            validateAsNumber={false}
                            validateAsString={false}

                            max={20}
                        />
                        <InputBox
                            label="CESS Rate"
                            name="cessRate"
                            required
                            inputPlaceholder="CESS Rate"
                            validateAsNumber={false}
                            validateAsString={false}

                            max={20}
                        />
                        <InputBox
                            label="CESS Amount"
                            name="cessAmount"
                            required
                            inputPlaceholder="CESS Amount"
                            validateAsNumber={false}
                            validateAsString={false}

                            max={20}
                        />
                        <InputBox
                            label="CESS Non Advol Rate"
                            name="cessNonAdvolRate"
                            required
                            inputPlaceholder="CESS Non Advol Rate"
                            validateAsNumber={false}
                            validateAsString={false}
                            disabled={true}
                            max={20}
                        />
                        <InputBox
                            label="CESS Non Advol Amount"
                            name="cessNonAdvolAmount"
                            required
                            inputPlaceholder="CESS Non Advol Amount"
                            validateAsNumber={false}
                            validateAsString={false}
                            disabled={true}
                            max={20}
                        />
                    </div>
                </div>

                <Divider></Divider>

                <div className="">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>Warehouse Settings</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <InputBox
                            label="Target Warehouse"
                            name="targetWarehouse"
                            required
                            inputPlaceholder="Target Warehouse"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="Available Qty at Target Warehouse"
                            name="availableQtyAtTargetWarehouse"
                            required
                            inputPlaceholder="Quantity"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="Available Qty at Company"
                            name="availableQtyAtCompany"
                            required
                            inputPlaceholder="Select or create"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                    </div>

                </div>

                <Divider></Divider>

                <div className="">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>References</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <InputBox
                            label="Sales Order"
                            name="salesOrder"
                            required
                            inputPlaceholder="Sales Order"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <Form.Item name="applyTDS" valuePropName="checked">
                            <Checkbox style={{marginTop:"30px"}}>Against Blanket Order</Checkbox>
                        </Form.Item>


                        <InputBox
                            label="Blanket Order"
                            name="blanketOrder"
                            required
                            inputPlaceholder="Blanket Order"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="Blanket order rate"
                            name="blanketOrderRate"
                            required
                            inputPlaceholder="Select or create"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="Sales Order Packed Item"
                            name="salesOrderPackedItem"
                            required
                            inputPlaceholder="Sales Order Packed Item"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                    </div>

                </div>

                <Divider></Divider>

                <div className="">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>Accounting Details</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <SelectBox
                            label="Expense Account"
                            name="expenseAccount"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={true}
                            selectOptions={[
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                            ]}
                            selectPlaceholder="Expense Account"
                        />
                        <SelectBox
                            label="WIP Composite Asset"
                            name="wipCompositeAsset"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={true}
                            selectOptions={[
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                            ]}
                            selectPlaceholder="WIP Composite Asset"
                        />
                    </div>
                </div>

                <Divider></Divider>

                <div className="">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>Manufacture</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <SelectBox
                            label="Manufacturer"
                            name="manufacturer"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={true}
                            selectOptions={[
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                            ]}
                            selectPlaceholder="Manufacturer"
                        />
                        <InputBox
                            label="Manufacturer Part Number"
                            name="manufacturerPartNumber"
                            required
                            inputPlaceholder="Manufacturer Part Number"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                    </div>
                </div>

                <Divider></Divider>

                <div className="mt-6">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>Item weight details</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <InputBox
                            label="Weight Per Unit"
                            name="weightPerUnit"
                            required={true}
                            inputPlaceholder="Weight Per Unit"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                        <InputBox
                            label="Total Weight"
                            name="totalWeight"
                            required={true}
                            inputPlaceholder="Total Weight"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />

                    </div>
                </div>

                <Divider></Divider>

                <div className="mt-6">
                    <h2 style={{ fontSize: "16px", marginBottom:"10px", }} className='font-bold'>IAccounting Dimensions</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <SelectBox
                            label="Project"
                            name="project"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={true}
                            selectOptions={[
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                            ]}
                            selectPlaceholder="Project"
                        />
                        <SelectBox
                            label="Cost center"
                            name="costCenter"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={true}
                            selectOptions={[
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                                { value: 'Stores-S', label: 'Stores-S' },
                            ]}
                            selectPlaceholder="Cost center"
                        />

                        <Form.Item name="isFixedAsset" valuePropName="checked">
                            <Checkbox style={{marginTop:"30px"}}>Is Fixed Asset</Checkbox>
                        </Form.Item>
                    </div>
                </div>
            </Form>
        </div>
    );
};

export default TableEditFormData;
