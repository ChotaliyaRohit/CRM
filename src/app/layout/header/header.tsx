import React, { useEffect, useState } from 'react';
import { Dropdown, Typography, Badge, Button, Form, message } from 'antd/es';
import type { FormProps, MenuProps } from 'antd/es';
import { SmileOutlined } from '@ant-design/icons';
import { usePathname, useRouter } from 'next/navigation';

import { MenuIconLeft, MenuIconRight } from '@/utils/icons/icons';
import { formatDateTime } from '@/utils/functions/commonFunction';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import Cookies from 'js-cookie';
import useFetchData from '@/utils/api/customFetchData';
import UpdatePasswordModal from '@/component/auth/UpdatePassword';
import AdminChangePassword from '@/component/auth/AdminChangePassword';
import service from '@/component/commons/service/service';
import { clearAll, addOpenModal, addCloseModal } from '@/redux/features/reduxData';
type FieldType = {
  username?: string
  emailAddress?: string
  currentPassword?: string
  newPassword?: string
  confirmNewPassword?: string
}
const { Title } = Typography;

const Header = ({ setResCollapsed, resCollapsed }: any) => {
  const { userData } = useSelector((state: any) => state.reduxData);
  const pathname = usePathname();
  const dispatch = useDispatch()
  const [adminChangePassword, setAdminChangePassword] = useState(false)


  const route = useRouter();
  // const userName = Cookies.get('userName')
  const handleLogout = () => {
    localStorage.clear();
    Cookies.remove('token')
    Cookies.remove('refreshToken')
    Cookies.remove('isSubscriptionExpired')
    dispatch(clearAll())
    setTimeout(() => {
      route.push('/login');
    }, 1000)
  };
  const [form] = Form.useForm();

  const modals = useSelector((state: any) => state.modals);
  const handleUpdatePassword = () => {
    dispatch(addOpenModal('updatePasswordModal'));
  }
  const [loader, setLoading] = useState(false)
  const { addData }: any = useFetchData()
  const [errorMessage, setErrorMessage] = useState('');
  const isAdmin = userData?.roles === "Admin"; // Adjust this condition based on actual role property

  const items: any = [
    {
      key: '1',
      label: 'Update Password',
      icon: <SmileOutlined />,
      onClick: handleUpdatePassword,
    },
    {
      key: '2',
      danger: true,
      label: 'Logout',
      icon: <SmileOutlined />,
      onClick: handleLogout,
    },
    isAdmin && {
      key: '3',
      danger: true,
      label: 'Admin Change Password',
      icon: <SmileOutlined />,
      onClick: () => adminhandleUpdatePassword(),
    },
  ].filter(Boolean); // Remove `false` values from the array
  const getInitials = (name: any) => {
    return name?.split(' ').map((word: any) => word?.charAt(0)?.toUpperCase()).join('');
  };

  const handleCancel = () => {
    dispatch(addCloseModal('updatePasswordModal'));
    setAdminChangePassword(false);
    form.resetFields();
  };

  const adminhandleUpdatePassword = () => {
    setAdminChangePassword(true)

  }


  const onFinish: FormProps<FieldType>['onFinish'] = async (data) => {
    setLoading(true)
    const requestData = {
      "userId": userData?.id,
      "currentPassword": data.currentPassword,
      "newPassword": data.newPassword,
      "confirmNewPassword": data.confirmNewPassword,
      isOldPassRequired: true
    }
    const loginRes = await addData(requestData, service?.API_URL?.login.updatePassword)
    if (loginRes?.apiStatus) {
      dispatch(addCloseModal('updatePasswordModal'));
      setTimeout(() => {
        setLoading(false)
      }, 2000);
    } else {
      // dispatch(addCloseModal('updatePasswordModal'));
      setTimeout(() => {
        setLoading(false)
      }, 2000);
    }
  }

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (
    errorInfo,
  ) => { }

  const handleOnChange = (e: any, key: any) => {
    form.setFieldValue(key, e.target.value?.trim())
    const confirmNewPassword = form.getFieldValue('confirmNewPassword')
    const newPassword = form.getFieldValue('newPassword');
    if (key === 'confirmNewPassword' || key === 'newPassword') {
      if (confirmNewPassword && confirmNewPassword !== newPassword) {
        setErrorMessage('Password mismatch')
      } else {
        setErrorMessage('')
      }
    }
  }
  useEffect(() => {
    if (modals.updatePasswordModal == false) {
      form.resetFields();
    }
  }, [modals.updatePasswordModal, loader]);
  return (
    <div className="bg-white dark:bg-dark-gray-200 px-5 py-4 rounded-[1rem] block-header flex justify-between gap-5 items-center relative">
      {/* {pathname === '/machine-shop-planning' && (
        <div className="schedule-message absolute flex items-center px-2 text-white rounded">
          {watchIcon}Scheduling is in progress. All data will be refreshed
          shortly.
        </div>
      )} */}
      <div className="block-header__col flex gap-3">
        <Button
          type="text"
          icon={resCollapsed ? <MenuIconRight /> : <MenuIconLeft />}
          onClick={() => setResCollapsed(!resCollapsed)}
          className="!w-[30px] h-[56px] p-0 !text-sm rounded-r-[5px] rounded-none !bg-white dark:!bg-dark-gray-200 dark:text-gray-dark xl:hidden"
        />
        <Title
          level={5}
          className="!text-sm !text-gray-dark  font-medium !mb-0"
        >
          Last Login: <span className="block">{formatDateTime(userData?.lastLoginDateTime)}</span>
        </Title>
      </div>
      <div className="block-header__col">
        {/* <DarkMode /> */}
        <Dropdown menu={{ items }}>
          <Link href='#' onClick={(e) => e.preventDefault()}>
            <div className="flex gap-3 items-center">
              <div className="">
                <Title
                  level={5}
                  className="!text-xs text-black dark:text-white font-medium !mb-0"
                >
                  <span className="block font-bold" style={{ textTransform: 'capitalize' }}>{userData?.firstName}</span>
                </Title>
              </div>
              <div className="">
                <Badge
                  className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center !text-xs  font-bold text-blue"
                  style={{ backgroundColor: '#52c41a' }}
                >
                  {getInitials(userData?.firstName)}
                </Badge>
              </div>
            </div>
          </Link>
        </Dropdown>
      </div>

      <UpdatePasswordModal
        isOpen={modals.updatePasswordModal}
        onClose={() => handleCancel()}
        errorMessage={errorMessage}
        loader={loader}
        handleOnChange={handleOnChange}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        form={form}
        userData={userData}
      />

      <AdminChangePassword
        isOpen={adminChangePassword}
        onClose={() => handleCancel()}
        errorMessage={errorMessage}
        loader={loader}
        handleOnChange={handleOnChange}
        onFinishFailed={onFinishFailed}

      />
    </div>
  );
};

export default Header;
