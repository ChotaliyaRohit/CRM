// src/component/pages/crm/CrmFilter.tsx
import React, { useState, useEffect } from 'react'; // Import useEffect and useState
import { Button, Form, message } from 'antd/es'; // Import message for feedback
import { useDispatch, useSelector } from 'react-redux';
import { addOpenModal } from '@/redux/features/reduxData';
import { dltIcon, filterIcon } from '@/utils/icons/icons';
import FilterModal from '@/component/commons/modal/FilterModal';
import SelectBox from '@/component/commons/selectbox/selectbox';
import InputBox from '@/component/commons/commonInput/Input'; // Ensure InputBox is imported
import CrmFilterFormBody from './CrmFilterFormBody'; // Keep this for the direct filter inputs on the page
import { DefaultFields, DefaultConditions } from '@/utils/constant'; // Assume DefaultFields is a constant with field options
import { MODULES } from '@/utils/enums';
import { useWatch } from 'antd/es/form/Form';

const CrmFilter = () => {
    const [filterForm] = Form.useForm();
    const { currentModule } = useSelector((state: any) => state.reduxData); // Get currentModule from Redux
    const dispatch = useDispatch();
    const [moduleFilterFields, setModuleFilterFields] = useState<any>(DefaultFields[MODULES.LEAD] || []);

    useEffect(() => {
        setModuleFilterFields(DefaultFields[currentModule] || []);
    }, [currentModule]);

    const handleFilterFinish = (values: any) => {
        console.log('Dynamic Filter values:', values);
        message.success('Dynamic filter applied!');
        // Here, you would typically dispatch an action to apply these dynamic filters
        // to your table data based on 'field', 'condition', and 'value'.
        dispatch(addOpenModal('')); // Close the modal after submission
    };

    // Note: handleCloseFilterModal is not directly used by FilterModal
    // but the closing logic is handled by dispatch(addOpenModal(''))
    const handleAddFilterRow = (add: any) => {
        add(); // Add a new empty item to the Form.List
    };

    const handleRemoveFilterRow = (remove: any, index: any) => {
        remove(index); // Remove the item at the specified index from the Form.List
    };
    const watchedFilters = useWatch('filters', filterForm) || [];
    return (
        <>
            <div className='flex justify-between items-start form-inner-filter' style={{ marginBottom: '20px' }}>
                <CrmFilterFormBody currentModule={currentModule} />

                <div className='flex gap-4 mt-[16px] ml-auto' style={{ marginLeft: '16px' }}> {/* Added ml-auto to push buttons to the right */}
                    <Button
                        onClick={() => {
                            dispatch(addOpenModal('filterModal')); // Open the FilterModal
                            filterForm.resetFields(); // Reset the form when opening the modal
                        }}
                        className='btn-outline'
                    >
                        {filterIcon}Filters
                    </Button>
                    <Button className='btn-outline'>Last Updated On</Button>
                </div>
            </div>
            <FilterModal
                className="DynamicFilterModal" // Changed class name for clarity
                title="Filters" // Added a clear title for the modal
                body={
                    <Form
                        form={filterForm}
                        name="dynamic_filter_form"
                        autoComplete="off"
                        layout="vertical"

                        onFinish={handleFilterFinish}
                        initialValues={{ filters: [{ field: undefined, condition: undefined, value: undefined }] }}

                    >
                        <Form.List name="filters">
                            {(fields, { add, remove }) => {
                                const selectedFields = watchedFilters.map((f: any) => f?.field).filter(Boolean); // removes undefined/null
                                return (
                                    <>
                                        {fields.map((field: any, index: number) => {
                                            const fieldValue = selectedFields?.[index];
                                            const filteredOptions = moduleFilterFields?.map((opt: any) => ({
                                                ...opt,
                                                disabled: selectedFields.includes(opt.value) && opt.value !== fieldValue,
                                            }));
                                            return (
                                                <div key={field.key} className="grid grid-cols-4 gap-4 items-end mb-4 p-3 border rounded-md bg-gray-50">
                                                    <Form.Item
                                                        {...field}
                                                        name={[field.name, 'field']}
                                                        fieldKey={[field.fieldKey, 'field']}
                                                        rules={[{ required: true, message: 'Select field!' }]}
                                                        className={index !== 0 ? "mt-[32px]" : ""}
                                                    >
                                                        <SelectBox
                                                            name={[field.name, 'field']}
                                                            selectOptions={filteredOptions}
                                                            keyField="value"
                                                            valueField="label"
                                                            selectPlaceholder="Select Field"
                                                        />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...field}
                                                        name={[field.name, 'condition']}
                                                        fieldKey={[field.fieldKey, 'condition']}
                                                        rules={[{ required: true, message: 'Select condition!' }]}
                                                        className={index !== 0 ? "mt-[32px]" : ""}
                                                    >
                                                        <SelectBox
                                                            name={[field.name, 'condition']}
                                                            selectOptions={DefaultConditions}
                                                            keyField="value"
                                                            valueField="label"
                                                            selectPlaceholder="Select Condition"
                                                        />
                                                    </Form.Item>

                                                    {/* Value Input */}
                                                    <Form.Item
                                                        {...field}
                                                        name={[field.name, 'value']}
                                                        fieldKey={[field.fieldKey, 'value']}
                                                        rules={[{ required: true, message: 'Enter value!' }]}
                                                        className={`col-span-1 ${index !== 0 ? "mt-[32px]" : ""}`}
                                                    >
                                                        <InputBox inputPlaceholder="Enter value" />
                                                    </Form.Item>

                                                    {index !== 0 && <Form.Item className={`col-span-1 ${index !== 0 ? "mt-[32px]" : ""}`}>
                                                        <Button
                                                            type="text"
                                                            onClick={() => handleRemoveFilterRow(remove, field.name)}
                                                            danger
                                                            icon={dltIcon}
                                                            className="flex items-center justify-center !p-0"
                                                        />
                                                    </Form.Item>}
                                                </div>
                                            )
                                        })}

                                        <Form.Item className="mt-4" style={{ maxWidth: "23%" }}>
                                            <Button
                                                disabled={moduleFilterFields.length === fields.length}
                                                type="dashed"
                                                onClick={() => handleAddFilterRow(add)}
                                                block
                                            >
                                                + Add Filter Row
                                            </Button>
                                        </Form.Item>
                                    </>
                                );
                            }}
                        </Form.List>

                        {/* Optional: Add a button to apply the filter inside the modal if FilterModal doesn't provide one */}
                        {/* If FilterModal has its own footer for buttons, you might not need this here */}
                        {/* <Form.Item className='col-span-2 flex justify-end'>
                            <Button type="primary" htmlType="submit">
                                Apply Filter
                            </Button>
                        </Form.Item> */}
                    </Form >
                }
            />
        </>
    )
}

export default CrmFilter