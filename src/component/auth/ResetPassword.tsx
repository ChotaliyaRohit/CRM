'use client'
import React, { useState } from 'react';
import { Button, Form } from 'antd/es';
import InputBox from '../commons/commonInput/Input';
import { useSearchParams, useRouter } from 'next/navigation';
import { isResetTokenAvailable } from '@/utils/functions/commonFunction';
import useFetchData from '@/utils/api/customFetchData';
import service from '../commons/service/service';

const ResetPassword = () => {
  const [form] = Form.useForm();
  const router = useRouter();;
  const [newPassword, setNewPassword] = useState('');
  const [reEnteredPassword, setReEnteredPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loader, setLoader] = useState(false);
  const searchParams = useSearchParams();
  const { addData }: any = useFetchData()



  const handleNewPasswordChange = (e: any) => {
    const value = e.target.value.trim();
    setNewPassword(value);
    if (reEnteredPassword && value !== reEnteredPassword) {
      setErrorMessage('Passwords do not match.');
    } else {
      setErrorMessage('');
    }
  };

  const handleReEnteredPasswordChange = (e: any) => {
    const value = e.target.value.trim();
    setReEnteredPassword(value);
    if (newPassword !== value) {
      setErrorMessage('Passwords do not match.');
    } else {
      setErrorMessage('');
    }
  };

  const handleSubmit = async (data: any) => {

    if (data.reEnteredPassword === data.newPassword) {
      const body = {
        code: isResetTokenAvailable(searchParams),
        newPassword: data.reEnteredPassword
      }
      try {
        setLoader(true);
        const addDataRes = await addData(body, service?.API_URL?.login?.resetPassword);
        if (addDataRes?.apiStatus) {
          form.resetFields()
          router.push('/login');
        }
        else {
          // router.push('/login');
        }

      } catch (error) {
        // Handle error (e.g., display error message)
      } finally {
        setLoader(false);
      }
    }
  };

  return (
    <div className='login_layout flex'>
      <div className='login_right_part w-full'>
        <div className='operator-sc'>
          <div className='login_form-wrap'>
            <h2 style={{ margin: '20px 0', textAlign: 'center' }}>Reset Password</h2>
            <Form
              name="basic"
              onFinish={handleSubmit}
              autoComplete="off"
              form={form}
            >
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
                  isPassword
                  value={newPassword}
                  handleOnChange={handleNewPasswordChange}
                />
              </Form.Item>

              <Form.Item>
                <label>
                  <strong>Re-enter Password</strong>
                </label>
                <InputBox
                  label=""
                  name="reEnteredPassword"
                  required
                  inputPlaceholder="Re-enter new password"
                  max={20}
                  isPassword
                  value={reEnteredPassword}
                  handleOnChange={handleReEnteredPasswordChange}
                />
              </Form.Item>

              {errorMessage && <p style={{ fontSize: '14px', color: 'red', marginBottom: '5px' }}>{errorMessage}</p>}

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="btn-main"
                  loading={loader}
                  disabled={loader}
                >
                  Reset Password
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;