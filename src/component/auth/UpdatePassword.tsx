import React from 'react';
import { Modal, Button, Form } from 'antd/es';
import InputBox from '../commons/commonInput/Input';

const UpdatePasswordModal: React.FC<any> = ({ errorMessage, loader, handleOnChange, onFinish, onFinishFailed, form, userData, isOpen, onClose }) => {
  return (
    <Modal
      className="main-modal update-pass-modal"
      title=""
      centered
      open={isOpen}
      footer={null}
      onCancel={onClose}
    >
      <h2 className='pass-title'><strong>Update Password
      </strong></h2>
      <div className="login_form-wrap">
        <Form
          form={form}
          name="basic"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <div className='grid grid-cols-2 gap-4'>
            <Form.Item>
              <label>
                <strong>Username</strong>
              </label>
              <InputBox
                label=""
                name="userName"
                required
                inputPlaceholder="Enter username or email"
                validateAsNumber={false}
                validateAsString={false}
                inputDefaultValue={userData?.userName}
                max={50}
                disabled
              />
            </Form.Item>
            <Form.Item>
              <label>
                <strong>Email Address</strong>
              </label>
              <InputBox
                label=""
                name="emailAddress"
                required
                inputPlaceholder="Enter username or email"
                validateAsNumber={false}
                validateAsString={false}
                inputDefaultValue={userData?.email}
                max={50}
                disabled
              />
            </Form.Item>

            <Form.Item>
              <label>
                <strong>Current Password</strong>
              </label>
              <InputBox
                label=""
                name="currentPassword"
                required
                inputPlaceholder="Enter current password"
                max={20}
                isPassword // New prop to specify password field
              />
            </Form.Item>
            <Form.Item>
              <label>
                <strong>New Password</strong>
              </label>
              <InputBox
                label=""
                name="newPassword"
                required
                inputPlaceholder="Enter new password"
                max={20}
                handleOnChange={(e: any) => handleOnChange(e, 'newPassword')}
                isPassword // New prop to specify password field
              />
            </Form.Item>

            <div>
              <Form.Item>
                <label>
                  <strong>Confirm Password</strong>
                </label>
                <InputBox
                  label=""
                  handleOnChange={(e: any) => handleOnChange(e, 'confirmNewPassword')}
                  name="confirmNewPassword"
                  required
                  inputPlaceholder="Enter confirm password"
                  max={20}
                  isPassword // New prop to specify password field
                />
              </Form.Item>
              <h1 className="error-msg">{errorMessage}</h1>
            </div>
          </div>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="btn-main"
              loading={loader} // Enable loading spinner
              disabled={loader} // Disable button while loading
            >
              Update Password
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Modal>

  );
};

export default UpdatePasswordModal;
