
import React, { useState } from 'react';
import { Form, Button, Flex, Layout } from 'antd/es';
import { closeIcon, loadIcon, saveIcon } from '@/utils/icons/icons';
import { useDispatch } from 'react-redux';
import Loader from '../loader/Loader';
import { reduxSliceData, addCloseModal, closeModal, setActiveKey } from '@/redux/features/reduxData';
const CommonFormForTab: React.FC<any> = ({

    form, body, shouldButtonShow = true,
    onFinish,
    closeName,
    initialValues,
    setFileList,
    loader,
    onFinishFailed,
    commonState,
}: any) => {
    const dispatch = useDispatch();
    const [formLoading, setFormLoading] = useState(false);
    const handleFinish = async (data: any) => {
        form.validateFields();

        if (formLoading) return;
        setFormLoading(true);
        try {
            await onFinish(data);
        } catch (error) {

            console.error("Error submitting form:", error);
        } finally {
            setTimeout(() => {
                setFormLoading(false);
            }, 2000);
        }
    };

    const onClose = () => {
        form.resetFields();
        if (setFileList) {
            setFileList([]);
        }
        dispatch(reduxSliceData({ key: 'unitStatus', data: true }));
        if (typeof commonState === 'function') {
            commonState([]); // Clear selected items
        }
        setTimeout(() => {

            dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))

        }, 100); // Adjust the delay time (1000ms = 1 second)

        form.resetFields();

        if (closeName) {
            dispatch(addCloseModal(closeName));
        } else {
            dispatch(closeModal());
        }
        dispatch(setActiveKey(['1']));
    };

    return (
        <Layout style={{ minHeight: '100vh' }} className='gap-4 bg-transparent layout-main'>

            <Form
                form={form}
                layout="vertical"
                className={`main-form flex justify-between h-full flex-col ${loader ? 'loader_blur' : ''}`}
                initialValues={initialValues}
                onFinish={handleFinish}
                onFinishFailed={onFinishFailed}
            >
                {
                    loader && <Loader />
                }
                {body}
                {shouldButtonShow && <Flex style={{ justifyContent: 'flex-end', gap: '12px', margin: '12px 0', padding: '0 17px' }}>
                    <Button className="btn-outline" onClick={onClose}>
                        {closeIcon}Cancel
                    </Button>
                    <Button disabled={formLoading || loader} type="primary" htmlType="submit" className="btn-main">
                        {(formLoading || loader) ? loadIcon : saveIcon} Save{' '}
                    </Button>
                </Flex>}
            </Form>
        </Layout>
    );
};

export default CommonFormForTab;