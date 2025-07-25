import React from 'react';
import { Modal, Button, Form } from 'antd/es';
import InputBox from '../commons/commonInput/Input';

const ForgotPasswordModal: React.FC<any> = ({ loader, onFinish, onFinishFailed, form, userData, isOpen, onClose, loaderForgotPassword }) => {
  return (
    <Modal
      className="main-modal forgot-pass-modal"
      title=""
      centered
      open={isOpen}
      footer={null}
      onCancel={onClose}
    >
      <div className='mb-7'>
        <h2 className='pass-title'><strong>Forgot Password
        </strong></h2>
        <h3 style={{ marginBottom: '15px' }}>You can enter the username linked to your account, and we'll send you an email.</h3>
      </div>
      <div className="login_form-wrap">
        <Form
          form={form}
          name="basic"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <div className='grid grid-cols-1'>
            <Form.Item>
              <label className='' style={{ marginBottom: "3px", display: "inline-block", }}>
                <strong>Username</strong>
              </label>
              <InputBox
                label=""
                name="userName"
                required
                inputPlaceholder="Enter Username"
                validateAsNumber={false}
                validateAsString={false}
                inputDefaultValue={userData?.userName}
                max={50}
              />
            </Form.Item>

          </div>
          <Form.Item className='forgot-popup-btn text-right'>
            <Button type="primary" htmlType="submit" className="btn-main"
              loading={loaderForgotPassword} // Enable loading spinner
              disabled={loaderForgotPassword} // Disable button while loading
            >
              Continue
            </Button>

          </Form.Item>

        </Form>

      </div>
      {/* <Button type="link" className=" btn-primary" onClick={onClose} >
        Or back to Sign in?
      </Button> */}
    </Modal>

  );
};

export default ForgotPasswordModal;
