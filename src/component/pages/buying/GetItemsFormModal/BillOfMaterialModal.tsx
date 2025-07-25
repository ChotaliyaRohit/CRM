import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";



const BillOfMaterialModal = () => {
    return (
        <>
        <div>
            <div className="grid grid-cols-1 gap-4">
                <div className="grid grid-cols-2 gap-4">
                    <SelectBox
                        label="BOM"
                        name="bom"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={true}
                        selectOptions={[
                            { value: 'BOM-1', label: 'BOM-1' },
                            { value: 'BOM-2', label: 'BOM-2' },
                        ]}
                        selectPlaceholder="Select BOM"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <SelectBox
                        label="For Warehouse"
                        name="forWarehouse"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={true}
                        selectOptions={[
                            { value: 'WH-1', label: 'Main Warehouse' },
                            { value: 'WH-2', label: 'Secondary Warehouse' },
                        ]}
                        selectPlaceholder="Select Warehouse"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <InputBox
                        label="Quantity"
                        name="quantity"
                        required
                        inputPlaceholder="Enter quantity"
                        validateAsNumber={true}
                        validateAsString={false}
                        max={10000}
                    />
                </div>
            </div>
        </div>
        </>
    );
}

export default BillOfMaterialModal;