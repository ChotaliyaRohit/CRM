import React from 'react';
import { Modal, Button, Flex } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';
import { closeIcon, saveIcon, cnfrmIcon } from '@/utils/icons/icons';
import { addCloseModal } from '@/redux/features/reduxData';

type CommonModalProps = {
    modalKey: string;
    title?: string;
    content: React.ReactNode;
    confirmText?: string;
    cancelText?: string;
    onConfirm?: () => Promise<void> | void;
    onCancel?: () => void;
    classForModal?: string;
    shouldBtnShow?: boolean
};

const CommonModal: React.FC<CommonModalProps> = ({
    modalKey,
    title = '',
    content,
    confirmText = 'Yes',
    cancelText = 'Cancel',
    onConfirm,
    onCancel,
    classForModal = 'main-modal details-modal-main',
    shouldBtnShow = true
}) => {
    const modals = useSelector((state: any) => state.modals);
    const dispatch = useDispatch();

    const handleCancel = () => {
        if (onCancel) {
            onCancel();
        } else {
            dispatch(addCloseModal(modalKey));
        }
    };

    const handleConfirm = async () => {
        onConfirm ? await onConfirm() :
            dispatch(addCloseModal(modalKey));
    };

    return (
        <Modal
            className={classForModal}
            title={title}
            centered
            open={modals[modalKey]}
            onCancel={handleCancel}
            footer={null}
        >
            <div className="modal-content alternate">
                {/* <p className="ant-upload-icon">{cnfrmIcon}</p> */}
                <div className="ant-upload-content dark:text-white">{content}</div>
            </div>
            {shouldBtnShow && <Flex wrap className="gap-4 justify-center mt-8">
                <Button icon={closeIcon} className="btn-outline" onClick={handleCancel}>
                    {cancelText}
                </Button>
                <Button icon={saveIcon} type="primary" className="btn-main" onClick={handleConfirm}>
                    {confirmText}
                </Button>
            </Flex>}
        </Modal>
    );
};

export default CommonModal;
