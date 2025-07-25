import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";

import React, { useState } from "react";
import {
    Modal,
    Input,
    Select,
    DatePicker,
    Button,
    Table,
    Space,
    Row,
    Col,
} from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Option } = Select;

const SalesOrderModal = () => {
    const [filters, setFilters] = useState<any>([]);

    const handleAddFilter = () => {
        setFilters([
            ...filters,
            { field: "ID", condition: "Equals", value: "" },
        ]);
    };

    const handleRemoveFilter = (index) => {
        const updated = [...filters];
        updated.splice(index, 1);
        setFilters(updated);
    };

    const handleFilterChange = (index, key, value) => {
        const updated = [...filters];
        updated[index][key] = value;
        setFilters(updated);
    };

    const columns = [
        {
            title: "Name",
            dataIndex: "name",
        },
        {
            title: "Customer",
            dataIndex: "customer",
        },
        {
            title: "Delivery Date",
            dataIndex: "deliveryDate",
        },
    ];

    return (
        <div className="">
            {/* Form Filters */}
            <div className="grid grid-cols-3 gap-4 mb-5">
                <div>
                    <InputBox
                        label="Name"
                        name="salesOrderName"
                        required
                        inputPlaceholder="Enter Name"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={50}
                    />
                </div>
                <div>
                    <SelectBox
                        label="Customer"
                        name="customer"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={true}
                        selectOptions={[
                            { value: 'Customer-1', label: 'ABC Ltd' },
                            { value: 'Customer-2', label: 'XYZ Inc' },
                        ]}
                        selectPlaceholder="Select Customer"
                    />
                </div>
                <div>
                    <InputBox
                        label="Delivery Date"
                        name="deliveryDate"
                        required
                        inputPlaceholder="DD/MM/YYYY"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={10}
                    />
                </div>
            </div>

            {/* Filter Rows */}
            <div>
                {filters.length === 0 ? (
                    <div style={{padding: "10px", background: "#f5f5f5", borderRadius: "4px", margin: "10px 0 20px 0", textAlign: "center", fontWeight:"500"}}>
                        No Filter Selected
                    </div>
                ) : (
                    filters.map((filter: any, index: any) => (
                        <div className="flex gap-4 mt-3">
                        <div className="grid grid-cols-3 gap-4 w-full" key={index} style={{ marginBottom: 8 }}>
                            <div>
                                <SelectBox
                                    label=""
                                    name="customer"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={true}
                                    selectOptions={[
                                        { value: 'ID', label: 'ID' },
                                        { value: 'Name', label: 'Name' },
                                        { value: 'Customer', label: 'Customer' },
                                    ]}
                                    selectPlaceholder="Select Customer"
                                />
                            </div>
                            <div>
                                <SelectBox
                                    label=""
                                    name="customer"
                                    keyField="value"
                                    valueField="label"
                                    mode={false}
                                    required={true}
                                    selectOptions={[
                                        { value: 'Equals', label: 'Equals' },
                                        { value: 'Contains', label: 'Contains' },
                                        { value: 'Starts With', label: 'Starts With' },
                                    ]}
                                    selectPlaceholder="Select Customer"
                                />

                            </div>
                            <div>
                                {/* <Input
                                    value={filter.value}
                                    onChange={(e) =>
                                        handleFilterChange(index, "value", e.target.value)
                                    }
                                    placeholder="Input text"
                                /> */}

                                <InputBox
                                    label=""
                                    name="bundleQuantity"
                                    required
                                    inputPlaceholder="Enter Quantity"
                                    validateAsNumber={true}
                                    validateAsString={false}
                                    max={9999}
                                />
                            </div>
                        </div>
                            <div>
                                <Button
                                    className="btn-outline"
                                    icon={<MinusCircleOutlined />}
                                    onClick={() => handleRemoveFilter(index)}
                                />
                            </div>
                        </div>
                    ))
                )}

                <div className="flex justify-start items-center mb-5 mt-3 gap-3">
                    <Button
                        className="btn-main"
                        icon={<PlusOutlined />}
                        onClick={handleAddFilter}
                    >
                        Add Filter
                    </Button>

                    {filters.length > 0 && (
                        <Button className="btn-outline" onClick={() => setFilters([])}>
                            Clear Filter
                        </Button>
                    )}
                </div>
            </div>

            {/* Table (no data for now) */}
            <Table
                columns={columns}
                dataSource={[]}
                pagination={false}
                locale={{ emptyText: " " }}
                bordered
            />
        </div>
    );
};

export default SalesOrderModal;
