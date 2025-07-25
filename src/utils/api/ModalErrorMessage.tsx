import React from 'react';
import { Modal, Button } from 'antd/es';

const ModalErrorMessage = ({ errorMessages }: any) => {
  const showErrorModal = () => {
    Modal.error({
      title: 'Error',
      content: (
        <div style={{ textAlign: 'center', whiteSpace: 'pre-line' }}>
          {errorMessages}
        </div>
      ),
      centered: true,
    });
  };

  return (
    <>
      <Button type="primary" onClick={showErrorModal}>
        Show Error
      </Button>
    </>
  );
};

export default ModalErrorMessage;
