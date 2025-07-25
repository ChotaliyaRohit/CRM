import React, { useEffect, useState } from 'react';
import { Modal, Button, Form } from 'antd/es';
import InputBox from '../commons/commonInput/Input';
import { useSelector } from 'react-redux';
import useFetchData from '@/utils/api/customFetchData';
import SelectBox from '../commons/selectbox/selectbox';
import service from '../commons/service/service';

const AdminChangePassword: React.FC<any> = ({ onFinishFailed, isOpen, onClose, loaderForgotPassword }) => {
    const [form] = Form.useForm();
    const { userData } = useSelector((state: any) => state.reduxData);
    const [loader, setLoading] = useState(false);
    const [reEnteredPassword, setReEnteredPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const { listData, addData, getListData }: any = useFetchData()


    const handleReEnteredPasswordChange = (e: any) => {
        const newPassword = form.getFieldValue('newPassword');
        const value = e.target.value.trim();
        setReEnteredPassword(value);
        if (newPassword !== value) {
            setErrorMessage('Passwords do not match.');
        } else {
            setErrorMessage('');
        }
    };

    const onFinish = async (data: any) => {
        setLoading(true)
        const requestData = {
            "adminUserId": userData?.id,
            targetUserId: data.targetUserId,
            "newPassword": data.newPassword,
        }

        const adminRes = await addData(requestData, service?.API_URL?.login.adminChangePassword);

        if (adminRes?.apiStatus) {
            setTimeout(() => {
                setLoading(false)
            }, 2000);


        } else {
            setTimeout(() => {
                setLoading(false)
            }, 2000);
        }
    }

    const modalListing = async () => {
        const apiUrls = {
            customer: service?.API_URL?.user.listing,
        };
        const enable = false
        await getListData(apiUrls, enable);
    };

    useEffect(() => {
        if (isOpen) {
            modalListing();
        } else {
            form.resetFields()
        }
    }, [isOpen])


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
                <h2 className='pass-title'><strong>Admin Change Password
                </strong></h2>

            </div>
            <div className="login_form-wrap">
                <Form
                    form={form}
                    name="basic"
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                >
                    <div className='grid grid-cols-1 gap-4'>
                        <div>
                            <label style={{ marginBottom: "3px", display: "inline-block" }}><strong>User:</strong></label>
                            <SelectBox
                                label=""
                                name="targetUserId"
                                keyField="id"
                                valueField="userName"
                                mode={false}
                                required={true}
                                selectOptions={listData?.customer || []}
                                selectPlaceholder="Select Customer"
                            />
                        </div>
                        <div>
                            <label style={{ marginBottom: "3px", display: "inline-block" }}><strong>New Password:</strong></label>
                            <InputBox
                                label=""
                                name="newPassword"
                                required={true}
                                inputPlaceholder="New Password"
                                validateAsNumber={false}
                                validateAsString={false}
                                isPassword
                            />
                        </div>

                        <div>
                            <label style={{ marginBottom: "3px", display: "inline-block" }}><strong>Confirm Password:</strong></label>
                            <InputBox
                                label=""
                                name="reEnteredPassword"
                                required
                                inputPlaceholder="Confirm Password"
                                max={20}
                                isPassword
                                value={reEnteredPassword}
                                handleOnChange={handleReEnteredPasswordChange}
                            />

                            {errorMessage && <p style={{ fontSize: '14px', color: 'red', marginBottom: '5px' }}>{errorMessage}</p>}
                        </div>

                    </div>
                    <Form.Item className='forgot-popup-btn text-right'>
                        <Button type="primary" htmlType="submit" className="btn-main"
                            loading={loader} // Enable loading spinner
                            disabled={loader} // Disable button while loading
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

export default AdminChangePassword;
