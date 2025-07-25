import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Checkbox, DatePicker, Form } from "antd";
import { useState } from "react";



const BillOfMaterialModal = () => {

    const [filters, setFilters] = useState<any>([]);

    const handleAddFilter = () => {
        setFilters([
            ...filters,
            { field: "ID", condition: "Equals", value: "" },
        ]);
    };
    const handleRemoveFilter = (index: any) => {
        const updated = [...filters];
        updated.splice(index, 1);
        setFilters(updated);
    };


    return (
        <>
            <div>
                <div className="grid grid-cols-1 gap-4">
                    <div className="grid grid-cols-3 gap-4">
                        <InputBox
                            label="Name"
                            name="name"
                            required
                            inputPlaceholder="Enter name"
                            validateAsString={true}
                            max={100}
                        />
                        <InputBox
                            label="Request By"
                            name="requestBy"
                            required
                            inputPlaceholder="Enter request by"
                            validateAsString={true}
                            max={100}
                        />
                        <Form.Item name="applyTDS" valuePropName="checked">
                            <Checkbox>Select Material Request Item</Checkbox>
                        </Form.Item>
                    </div>
                    <div>
                        {filters.length === 0 ? (
                            <div style={{ padding: "10px", background: "#f5f5f5", borderRadius: "4px", margin: "10px 0 20px 0", textAlign: "center", fontWeight: "500" }}>
                                No Filter Selected
                            </div>
                        ) : (
                            filters.map((filter: any, index: any) => (
                                <div className="flex gap-4 mt-3">
                                    <div className="grid grid-cols-2 gap-4 w-full" key={index} style={{ marginBottom: 8 }}>
                                        <div>
                                            <InputBox
                                                label="Name"
                                                name="name"
                                                required
                                                inputPlaceholder="Enter name"
                                                validateAsString={true}
                                                max={100}
                                            />
                                            <Form.Item
                                                label="Scheduled Date"
                                                name="scheduledDate"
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





                </div>
            </div>
        </>
    );
}

export default BillOfMaterialModal;