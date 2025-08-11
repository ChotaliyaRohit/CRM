import React from 'react';
import { Form, Typography, Button, Space, Tooltip } from 'antd/es';
import { PlusOutlined, EditOutlined, DeleteOutlined, SettingOutlined } from '@ant-design/icons';
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";

const { Title } = Typography;

const ProcessRecipeInnerModalFields = () => {
    return (
        <div >
            {/* Top Row: Machine, Process, Eligible Loss */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox
                    required
                    label="Machine"
                    name="machine"
                    keyField="value"
                    valueField="label"
                    selectOptions={[
                        { value: 'Machine A', label: 'Machine A' },
                        { value: 'Machine B', label: 'Machine B' },
                    ]}
                    selectPlaceholder="Select Machine"
                />
                <InputBox
                    label="Process"
                    name="process"
                    inputPlaceholder="Auto-Fetched after selecting machine"
                    disabled
                />
                <InputBox
                    label="Eligible Loss (%)"
                    name="eligibleLoss"
                    inputPlaceholder=""
                />
            </div>

            <Title level={4} className="mt-8 flex justify-between items-center">
                Add Parameters
                {/* <Button icon={<SettingOutlined />} /> */}
            </Title>

            <Form.List name="parameters">
                {(fields, { add, remove }) => (
                    <>
                        {fields.map(({ key, name, ...restField }) => (
                            <Space key={key} className="flex-wrap items-end" style={{ width: '100%', marginBottom: 8, display: 'flex' }} align="baseline">
                                <SelectBox
                                    valueField='value'
                                    keyField='value'
                                    {...restField}
                                    name={[name, 'parameterName']}
                                    selectOptions={[
                                        { value: 'Big OD', label: 'Big OD' },
                                        { value: 'Mid OD', label: 'Mid OD' },
                                        { value: 'Small OD', label: 'Small OD' },
                                    ]}
                                    selectPlaceholder="Parameter Name"
                                />
                                <InputBox
                                    {...restField}
                                    name={[name, 'uom']}
                                    inputPlaceholder="UOM"
                                />
                                <InputBox
                                    {...restField}
                                    name={[name, 'ucl']}
                                    inputPlaceholder="UCL"
                                />
                                <InputBox
                                    {...restField}
                                    name={[name, 'lcl']}
                                    inputPlaceholder="LCL"
                                />
                                <SelectBox
                                    valueField='value'
                                    keyField='value'
                                    {...restField}
                                    name={[name, 'deviationAllowed']}
                                    selectOptions={[
                                        { value: 'Yes', label: 'Yes' },
                                        { value: 'No', label: 'No' },
                                    ]}
                                    selectPlaceholder="Deviation Allowed"
                                />
                                <InputBox
                                    {...restField}
                                    name={[name, 'description']}
                                    inputPlaceholder="Description"
                                    style={{ flexGrow: 1 }}
                                />

                                <Form.Item>
                                    <Space>
                                        <Tooltip title="Edit">
                                            <Button
                                                icon={<EditOutlined />}
                                                onClick={() => console.log('Edit clicked for', name)}
                                            />
                                        </Tooltip>
                                        <Tooltip title="Delete">
                                            <Button
                                                icon={<DeleteOutlined />}
                                                onClick={() => remove(name)}
                                            />
                                        </Tooltip>
                                    </Space>
                                </Form.Item>
                            </Space>
                        ))}
                        <Form.Item>
                            <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
                                Add Parameter
                            </Button>
                        </Form.Item>
                    </>
                )}
            </Form.List>
        </div>
    );
};

export default ProcessRecipeInnerModalFields;
