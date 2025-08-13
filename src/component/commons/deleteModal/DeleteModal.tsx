'use client'
import React from 'react';
import { Button, Flex, Modal } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';

import { closeIcon, cnfrmIcon, saveIcon } from '@/utils/icons/icons';

import { addCloseModal, pagination } from '@/redux/features/reduxData';
import { useCrudOperations } from '@/utils/api/useCrudOperation';
import { useFetchData } from '@/utils/api/useFetchData';

const DeleteModal = ({ id, deleteUrl }: any) => {
    const modals = useSelector((state: any) => state.modals);
    const { deleteModalId } = useSelector((state: any) => state.reduxData);
    const { deleteItem } = useCrudOperations(deleteUrl);
    const { fetchData } = useFetchData<any>(deleteUrl, {
        isPaginated: false // This tells the hook to NOT include pageIndex and pageSize
    })
    const dispatch = useDispatch();

    const handleCancel = () => {
        dispatch(addCloseModal('deleteModal'));
    };
    console.log(deleteModalId, deleteUrl, 'deleteModalId');
    const handleSave = async () => {
        try {
            // return
            let response: any = await deleteItem(deleteModalId);
            console.log(response, 'response');

            if (response?.apiStatus) {
                dispatch(addCloseModal('deleteModal'));
                let response: any = await fetchData()
                dispatch(pagination({ pageIndex: 1, pageSize: 10 }))
            }
            console.log(response, 'response');
        } catch (error) {
            console.error('Error saving data:', error);

        }
    };

    return (
        <>
            <Modal
                className="main-modal"
                title=""
                centered
                onCancel={handleCancel}
                open={modals.deleteModal}
                footer={null} // Disable default footer buttons
            >
                <div className="modal-content alternate">
                    <p className="ant-upload-icon">{cnfrmIcon}</p>
                    <p className="ant-upload-text dark:text-white">
                        Are you sure you want to <br /> delete this record?
                    </p>
                </div>
                <Flex wrap className="gap-4 justify-center">
                    <Button
                        icon={closeIcon}
                        className="btn-outline"
                        onClick={handleCancel}
                    >
                        No
                    </Button>
                    <Button
                        icon={saveIcon}
                        type="primary"
                        className="btn-main"
                        onClick={() => handleSave()}
                    >
                        Yes
                    </Button>
                </Flex>
            </Modal>
        </>
    );
};

export default DeleteModal;
