'use client';

import React, { FC } from 'react';
import { Button, Form, Modal } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { addCloseModal } from '@/redux/features/reduxData';
import type { FormInstance } from 'antd/es/form';


interface FilterModalProps {
    // onApply: (values: any) => void;
    body: React.ReactNode;
    className?: string;
    title?: string;
    onFinish?: (values: any) => void;
    buttonText?: Array<string>; // Optional button text array

}

const FilterModal: FC<FilterModalProps> = ({ onFinish, buttonText, body, className, title }) => {
    const dispatch = useDispatch();
    const modals = useSelector((state: any) => state.modals);
    const [form] = Form.useForm();

    const handleCancel = () => {
        dispatch(addCloseModal('filterModal'));
    };

    const handleClear = () => {
        form.resetFields();
    };

    const handleApply = async () => {
        const values = form.getFieldsValue();
        await form.validateFields();
        dispatch(addCloseModal('filterModal'));
    };

    return (
        <Modal
            title={title}
            centered
            open={modals.filterModal}
            onCancel={handleCancel}
            footer={null}
            className={`filter-modal ${className}`}
        >
            <Form form={form} layout="vertical" onFinish={onFinish}>
                {body}
                <div className="flex gap-4 mt-5 filter-btn-group">
                    <Button onClick={handleClear} className="btn-outline">
                        {buttonText && buttonText[0] ? buttonText[0] : 'Clear All'}
                    </Button>
                    <Button type="primary" onClick={handleApply} className="btn-main">
                        {buttonText && buttonText[1] ? buttonText[1] : 'Save'}
                    </Button>
                </div>
            </Form>
        </Modal>
    );
};

export default FilterModal;
