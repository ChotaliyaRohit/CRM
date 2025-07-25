import CKEditorField from "@/component/commons/CKEditor/CKEditorField"
import InputBox from "@/component/commons/commonInput/Input"
import SelectBox from "@/component/commons/selectbox/selectbox"
import { dltIcon } from "@/utils/icons/icons"
import { Button, Form } from "antd/es"

const OpportunityItemFields = () => {
    return (

        <div className="p-5 shadow-md">
            <div className="flex justify-end items-center filter-top-content">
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
                {/* Top Row */}
                <div className="grid grid-cols-2 gap-4">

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
                    <SelectBox
                        label="UOM"
                        name="UOM"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        // required={true}
                        selectOptions={[
                            { value: 'UOM-1', label: 'UOM-1' },
                            { value: 'UOM-2', label: 'UOM-2' },
                            { value: 'UOM-3', label: 'UOM-3' },
                        ]}
                        selectPlaceholder="mm"
                    />
                    <InputBox
                        label="Item Name"
                        name="itemName"
                        // required
                        inputPlaceholder="First name"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={20}
                    />
                    <InputBox
                        label="Quantity"
                        name="Quantity"
                        // required
                        inputPlaceholder="230"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={20}
                    />
                </div>
                <div className="mt-6">
                    {/* <h2 className="text-lg font-bold grid-title">Description</h2> */}
                    {/* <div className='grid grid-cols-2 gap-4' style={{ marginTop: "25px", }}> */}
                    <div className='form-item'>
                        <CKEditorField
                            name="Description"
                            label="Description"
                            placeholder="Write here..."
                        />
                    </div>
                    {/* </div> */}
                </div>


                <div className="mt-6">
                    <h2 className="text-lg font-bold grid-title">Quantity and Warehouse</h2>

                    <div className="grid grid-cols-2 gap-4">



                        <InputBox
                            label="Rate"
                            name="rate"
                            required
                            inputPlaceholder="200.04"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />

                        <InputBox
                            label="Amount"
                            name="Amount"
                            required
                            inputPlaceholder="200.04"
                            validateAsNumber={false}
                            validateAsString={false}
                            max={20}
                        />
                    </div>
                </div>
            </Form>
        </div>
    )
}

export default OpportunityItemFields