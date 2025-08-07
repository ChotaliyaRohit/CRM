'use client';

import React, { FC } from 'react';
import { Button, Form, Modal } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { addCloseModal, reduxSliceData } from '@/redux/features/reduxData';
import type { FormInstance } from 'antd/es/form';
import Link from 'next/link';


interface CommonModalProps {
    onFinish: (values: any) => void;
    body: React.ReactNode;
    className?: string;
    title?: string;
    modalOpenKey?: string; // Optional key to identify the modal
    buttonText?: Array<string>; // Optional button text array
}

const CommonModal: FC<CommonModalProps> = ({ onFinish, body, className, title, modalOpenKey, buttonText }) => {
    const dispatch = useDispatch();
    const modals = useSelector((state: any) => state.modals);
    console.log('CommonModal modals:', modals);
    const [form] = Form.useForm();

    const handleCancel: () => void = () => {
        dispatch(addCloseModal(modalOpenKey || 'commanModal'));
        dispatch(reduxSliceData({ key: 'modalType', data: null }));
        dispatch(reduxSliceData({ key: 'modalTitleName', data: null }));
    };

    const handleClear = () => {
        form.resetFields();
    };


    console.log('CommanModal rendered', buttonText);

    return (
        <Modal
            title={title}
            centered
            open={modals[modalOpenKey || 'commanModal']}
            onCancel={handleCancel}
            footer={null}
            className={`filter-modal ${className}`}
            width={1780}
            height={800}
        >
            <Form form={form} layout="vertical" onFinish={onFinish}>
                {body}
                <div className="flex gap-4 mt-5 justify-between">

                    <div className="flex items-center border-t pt-4 ">
                        <Link href={'/stock-item/edit-full-form'}>
                            <Button className="btn-outline">Edit Full Form</Button>
                        </Link>

                    </div>
                    <div className='flex gap-4'>
                        <Button onClick={handleClear} className="btn-outline">
                            {buttonText && buttonText[0] ? buttonText[0] : 'Clear All'}
                        </Button>
                        <Button htmlType="submit" className="btn-main">
                            {buttonText && buttonText[1] ? buttonText[1] : 'Save'}
                        </Button>
                    </div>
                </div>
            </Form>
        </Modal>
    );
};

export default CommonModal;
