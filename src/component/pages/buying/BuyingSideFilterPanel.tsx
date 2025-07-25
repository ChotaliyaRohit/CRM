// components/SideFilterPanel.tsx
import SelectBox from '@/component/commons/selectbox/selectbox';
import { Card, Form, Input, Button } from 'antd';
import Sider from 'antd/es/layout/Sider';

const BuyingSideFilterPanel = () => {
    return (
        <Sider width={250} className='inner-sider'>
            <div style={{ width: '100%' }} className='flex flex-col gap-4'>
                <Card title="Filter By" size="small">
                    <div className='mb-2'>
                        <Form.Item className='form-item'>
                            <label htmlFor="">Assigned To</label>
                        </Form.Item>
                        <SelectBox
                            name="assignedto"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={false}
                            selectOptions={[
                                { value: 'jayesh', label: 'jayesh' },
                                { value: 'jayesh', label: 'chotaliya' },
                            ]}
                            selectPlaceholder="Select Assigned"
                        />
                    </div>

                    <div>
                        <Form.Item className='form-item'>
                            <label htmlFor="">Created By</label>
                        </Form.Item>

                        <SelectBox
                            name="CreatedBy"
                            keyField="value"
                            valueField="label"
                            mode={false}
                            required={false}
                            selectOptions={[
                                { value: 'Ajay', label: 'Ajay' },
                                { value: 'Padharia', label: 'Padharia' },
                            ]}
                            selectPlaceholder="Select Created By"
                        />
                    </div>

                </Card>
                <Card title="Edit Filters" size="small">
                    <Button className='btn-main' block>Tags</Button>
                </Card>
                <Card title="Show Tags" size="small">
                    <Form.Item className='form-item'>
                        <Input placeholder="Filter Name" />
                    </Form.Item>
                </Card>
            </div>
        </Sider>
    );
};

export default BuyingSideFilterPanel;
