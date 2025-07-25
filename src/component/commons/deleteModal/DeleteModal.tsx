'use client'
import React from 'react';
import { Button, Flex, Modal } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';

import { closeIcon, cnfrmIcon, dltIcon, saveIcon } from '@/utils/icons/icons';

import useFetchData from '@/utils/api/customFetchData';
import { addCloseModal } from '@/redux/features/reduxData';

const DeleteModal = ({ id, deleteUrl }: any) => {
    const modals = useSelector((state: any) => state.modals);
    const { deleteItem } = useFetchData();
    const { deleteModalId } = useSelector((state: any) => state.reduxData);

    const dispatch = useDispatch();

    const handleCancel = () => {
        dispatch(addCloseModal('deleteModal'));
    };
    const handleSave = async () => {
        await deleteItem(deleteModalId, deleteUrl);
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
                        onClick={() => handleSave(id)}
                    >
                        Yes
                    </Button>
                </Flex>
            </Modal>
        </>
    );
};

export default DeleteModal;
