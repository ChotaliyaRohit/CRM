import React, { useCallback, useEffect } from 'react'; // Import useEffect
import { Modal, Button, Flex } from 'antd/es';
import CommonFormForTab from '@/component/commons/commonForm/CommonFormForTab';
import { useSelector, useDispatch } from 'react-redux'; // Import useSelector and useDispatch
import { addCloseModal } from '@/redux/features/reduxData'; // Assuming this action creator is correct

const CrmTableForm: React.FC<any> = ({
    initialValues,
    formBody,
    onFormSubmit,
    onFormSubmitFailed,
    shouldButtonShow = true,
    closeName,
    setFileList,
    loader,
    commonState,
    children,
    form,
    headerName
}) => {
    const dispatch = useDispatch(); // Get dispatch
    const modals = useSelector((state: any) => state.modals); // Get modals state from Redux
    const { currentModule } = useSelector((state: any) => state.reduxData)

    const isModalVisible = modals.filterModal;

    // Use useEffect to set initial form values when the modal opens via Redux
    useEffect(() => {
        if (isModalVisible && initialValues) {
            form?.setFieldsValue(initialValues);
        } else if (!isModalVisible) {
            // Reset form fields when modal closes
            form?.resetFields();
            if (setFileList) {
                setFileList([]);
            }
            if (typeof commonState === 'function') {
                commonState([]);
            }
        }
    }, [isModalVisible, initialValues, form, setFileList, commonState]);


    const handleFinish = useCallback(async (values: any) => {
        try {

            form?.validateFields();
            // await onFormSubmit(values);
            // After successful submission, close the modal by dispatching the Redux action
            // dispatch(addCloseModal('filterModal'));
            form?.resetFields(); // Reset form fields after successful submission
        } catch (error) {
            console.error("Form submission error in modal:", error);
        }
    }, [onFormSubmit, form, dispatch]);

    const handleModalCancel = useCallback(() => {
        dispatch(addCloseModal('filterModal')); // Close the modal via Redux
    }, [dispatch]);

    return (
        <Modal
            title={headerName || currentModule}
            open={isModalVisible} // Controlled by Redux state
            onCancel={handleModalCancel} // Ant Design Modal's built-in cancel handler
            footer={null}
            // destroyOnClose={true} // Re-enabled: Important for resetting form fields when modal closes
            width={700}
        >
            <Flex style={{ justifyContent: 'flex-end', gap: '10px', marginBottom: '10px' }}>

                <Button>Duplicate</Button>
                <Button>Move</Button>
            </Flex>
            <CommonFormForTab
                form={form}
                body={formBody}
                shouldButtonShow={shouldButtonShow}
                onFinish={handleFinish} // This will also close the modal via Redux on success
                closeName={closeName} // This `closeName` (e.g., 'filterModal') will be used by CommonFormForTab's internal `onClose`
                initialValues={initialValues} // Keep this for CommonFormForTab's internal logic if it relies on it
                setFileList={setFileList}
                loader={loader}
                onFinishFailed={onFormSubmitFailed}
                commonState={commonState}
            />
        </Modal>
    );
};

export default CrmTableForm;