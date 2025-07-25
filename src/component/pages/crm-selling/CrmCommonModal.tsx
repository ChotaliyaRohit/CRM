'use client';

import React, { FC } from 'react';
import { Button, Form, Modal } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { addCloseModal, reduxSliceData } from '@/redux/features/reduxData';
import type { FormInstance } from 'antd/es/form';


interface CommonModalProps {
    onFinish: (values: any) => void;
    body: React.ReactNode;
    className?: string;
    title?: string;
    modalOpenKey?: string; // Optional key to identify the modal
    buttonText?: Array<string>; // Optional button text array
    isMajorModal?: boolean,
    handleEditForm?: any,
    form: FormInstance,
    initialValues?: any
}

const CrmCommonModal: FC<CommonModalProps> = ({ initialValues = {}, isMajorModal = false, handleEditForm, form, onFinish, body, className, title, modalOpenKey, buttonText }) => {
    const dispatch = useDispatch();
    const modals = useSelector((state: any) => state.modals) || {};

    const handleCancel = () => {
        form && form.resetFields();
        dispatch(addCloseModal(modalOpenKey || 'crmCommonModal'));
        dispatch(reduxSliceData({ key: 'modaglType', data: null }));
        dispatch(reduxSliceData({ key: 'modalTitleName', data: null }));
    };

    const handleClear = () => {
        form && form.resetFields();
    };

    return (
        <Modal
            title={title}
            centered
            open={modals[modalOpenKey || 'crmCommonModal']}
            onCancel={handleCancel}
            footer={null}
            className={`filter-modal ${className}`}
        >
            <Form form={form} layout="vertical" onFinish={onFinish} initialValues={initialValues}>
                {body}
                <div className="flex gap-4 mt-5 filter-btn-group">
                    {isMajorModal ? <Button className="btn-outline" onClick={handleEditForm}>Edit Full Form</Button> : <Button onClick={handleClear} className="btn-outline">
                        {buttonText?.[0] || 'Clear All'}
                    </Button>}
                    <Button htmlType="submit" className="btn-main">
                        {buttonText?.[1] || 'Save'}
                    </Button>
                </div>
            </Form>
        </Modal>
    );
};

export default CrmCommonModal;
