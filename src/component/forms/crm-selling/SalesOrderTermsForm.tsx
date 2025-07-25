// src/component/forms/salesOrder/SalesOrderTermsForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Typography, Skeleton, Button, message } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';
import { commonOptions } from '@/utils/constant';
import { PlusOutlined } from '@ant-design/icons';
import { DUMMY_SALES_ORDER_PAYMENT_SCHEDULE } from '@/dummyData';
import { SalesOrderPaymentScheduleColumns } from '@/component/columns/crm-selling/SalesOrderPaymentScheduleColumns';
import CKEditorField from '@/component/commons/CKEditor/CKEditorField';

const { Title } = Typography;

interface SalesOrderTermsFormProps {
    form: any; // Ant Design form instance
}

const SalesOrderTermsForm: React.FC<SalesOrderTermsFormProps> = ({ form }) => {
    const [paymentScheduleData, setPaymentScheduleData] = useState<any[]>([]);

    useEffect(() => {
        setPaymentScheduleData(form.getFieldValue('paymentSchedule') || DUMMY_SALES_ORDER_PAYMENT_SCHEDULE);
    }, [form]);

    const handleAddRow = (type: 'paymentSchedule') => {
        let newRow: any = {};
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'paymentSchedule') {
            currentData = paymentScheduleData;
            setData = setPaymentScheduleData;
            formFieldName = 'paymentSchedule';
            newRow = { key: `SOPS${currentData.length + 1}-${Date.now()}`, no: currentData.length + 1, paymentTerm: '', description: '', dueDate: null, invoicePortion: 0, paymentAmount: 0 };
        }

        const updatedData = [...currentData, newRow];
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.success(`New row added to ${type}!`);
    };

    const handleSaveInlineEdit = (type: 'paymentSchedule') => async (updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                let currentData: any[] = [];
                let setData: React.Dispatch<React.SetStateAction<any[]>>;
                let formFieldName: string;

                if (type === 'paymentSchedule') { currentData = paymentScheduleData; setData = setPaymentScheduleData; formFieldName = 'paymentSchedule'; }

                const updatedData = currentData.map((row: any) =>
                    row.key === updatedRecord.key ? updatedRecord : row
                );
                setData(updatedData);
                form.setFieldsValue({ [formFieldName]: updatedData });
                message.success(`Row saved successfully in ${type}!`);
                resolve();
            }, 300);
        });
    };

    const handleRemoveRow = (type: 'paymentSchedule') => (indexToRemove: number) => {
        let currentData: any[] = [];
        let setData: React.Dispatch<React.SetStateAction<any[]>>;
        let formFieldName: string;

        if (type === 'paymentSchedule') { currentData = paymentScheduleData; setData = setPaymentScheduleData; formFieldName = 'paymentSchedule'; }

        const updatedData = currentData.filter((_, index) => index !== indexToRemove);
        setData(updatedData);
        form.setFieldsValue({ [formFieldName]: updatedData });
        message.info(`Row removed from ${type}!`);
    };


    return (
        <div className="p-4">
            <Title level={4} className="mb-4">Payment Terms</Title>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <SelectBox valueField='value' keyField='label' label="Payment Terms Template" name="paymentTermsTemplate" selectOptions={commonOptions.filter(opt => ['Standard Terms', 'Net 30', 'Net 60'].includes(opt.label))} selectPlaceholder="Select Template" />
            </div>

            <Title level={5} className="mt-4 mb-4">Payment Schedule</Title>
            <CommonTableComponent
                columns={SalesOrderPaymentScheduleColumns(handleRemoveRow('paymentSchedule'))}
                data={paymentScheduleData}
                allowInlineEdit
                allowRowSelect={true}
                onSaveInlineEdit={handleSaveInlineEdit('paymentSchedule')}
            // pagination={false}
            // rowKey="key"
            />
            <Button type="dashed" onClick={() => handleAddRow('paymentSchedule')} icon={<PlusOutlined />} className="mt-4">
                Add Row
            </Button>

            <Title level={4} className="mt-8 mb-4">Terms & Conditions</Title>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <InputBox label="Terms" name="terms" inputPlaceholder="Enter Terms" />
                <Form.Item name="termsAndConditionContent" label="Terms and Condition Content">
                    <CKEditorField
                        name="termsAndConditionContent"
                        placeholder="Enter terms and condition content..."
                        height="300px"
                    />
                </Form.Item>
            </div>
        </div>
    );
};

export default SalesOrderTermsForm;