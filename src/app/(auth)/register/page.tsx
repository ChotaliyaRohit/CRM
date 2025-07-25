'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import type { FormProps } from 'antd/es'
import { Button, Form } from 'antd/es'
import InputBox from '@/component/commons/commonInput/Input'
import useFetchData from '@/utils/api/customFetchData'
import { setCookie } from '@/utils/functions/commonFunction'
import { useRouter } from 'next/navigation'
import SelectBox from '@/component/commons/selectbox/selectbox'
import service from '@/component/commons/service/service'


type FieldType = {
  firstName?: string
  lastName?: string
  userName?: string
  email?: string
  phoneNumber?: string
  password?: string
  remember?: string
  roles?: string
}
const RegisterPage = () => {
  const router = useRouter();

  const { loginApiData, listData, getListData }: any = useFetchData()
  const [loader, setLoading] = useState(false)

  const [dateTime, setDateTime] = useState<any>({
    dayOfWeek: '',
    month: '',
    day: '',
    time: '',
  })

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const dayOfWeek = now.toLocaleDateString('en-US', { weekday: 'short' })
      const month = now.toLocaleDateString('en-US', { month: 'short' })
      const day = now.getDate()
      const time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
      setDateTime({
        dayOfWeek,
        month,
        day,
        time,
      })
    }

    // Update every second
    updateTime()
    const intervalId = setInterval(updateTime, 1000)
    return () => clearInterval(intervalId)
  }, [])

  const modalListing = async () => {
    const apiUrls = {
      unitList: service?.API_URL?.unitList?.listing,
    };
    await getListData(apiUrls);
  };

  useEffect(() => {
    modalListing();
  }, []);


  const onFinish: FormProps<FieldType>['onFinish'] = async (data) => {
    setLoading(true)
    const addDataRes = await loginApiData(data, service?.API_URL?.register.register)


    if (addDataRes) {
      setTimeout(() => {
        setCookie('token', addDataRes.accessToken, 7)
        localStorage.setItem('token', addDataRes.accessToken)

        setCookie('refreshToken', addDataRes.refreshToken, 7)
        localStorage.setItem('refreshToken', addDataRes.refreshToken)
        router.push('/');
        setLoading(true)
      }, 1000)
    }
  }

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (
    errorInfo,
  ) => { }

  return (
    <div className="login_layout flex register_layout">
      <div className="login_left_part w-full">
        <div className="login_banner">
          <Image
            src={'/images/register_sc.png'}
            width={907}
            height={875}
            alt="AlpineMach"
            className=""
          />
        </div>
      </div>

      <div className="login_right_part w-full text-center">
        <div className="login_form-wrap">
          <h2>Registration Form</h2>
          <Form
            name="basic"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            layout="vertical"
            className="main-form flex justify-between h-full flex-col"

            autoComplete="off"
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              <InputBox
                label="First Name"
                name="firstName"
                required
                inputPlaceholder="First name"
                validateAsNumber={false}
                validateAsString={false}
                max={20}
              />

              <InputBox
                label="Last Name"
                name="lastName"
                required
                inputPlaceholder="Last name"
                validateAsNumber={false}
                validateAsString={false}
                max={20}
              />

              <InputBox
                label="User Name"
                name="userName"
                required
                inputPlaceholder="User name"
                validateAsNumber={false}
                validateAsString={false}
                max={20}
              />


              <InputBox
                label="Password"
                name="password"
                required
                inputPlaceholder="Password"
                validateAsNumber={false}
                validateAsString={false}
                max={20}
              />

              <InputBox
                label="Email"
                name="email"
                required
                inputPlaceholder="Email"
                validateAsNumber={false}
                validateAsString={false}
                max={20}
              />

              <InputBox
                label="Phone"
                name="phone"
                required
                inputPlaceholder="Phone"
                validateAsNumber={false}
                validateAsString={false}
                max={20}
              />

              <SelectBox
                label="Roles"
                name="roles"
                keyField="value"
                valueField="label"
                mode={false}
                required={false}
                selectOptions={[
                  { value: 'Role-1', label: 'Role-1' },
                  { value: 'Role-2', label: 'Role-2' },
                  { value: 'Role-3', label: 'Role-3' },
                ]}
                selectPlaceholder="Select Roles"
              />

              <SelectBox
                label="Unit Name"
                name="unitId"
                keyField="unitId"
                valueField="unitName"
                mode={true}
                required={false}
                selectOptions={listData?.unitList}
                // handleMultiSelectChange={(value) => handleChangeUnit(value)}
                selectPlaceholder="Select Unit"
              />

            </div>

            <Form.Item>
              <Button type="primary" htmlType="submit" className="btn-main"
                loading={loader} // Enable loading spinner
                disabled={loader} // Disable button while loading
              >
                Register
              </Button>
            </Form.Item>

          </Form>
          <div className="powered-msg flex">
            <p>Powered By</p>
            <Image
              src={'/images/aqe-digital-logo.svg'}
              width={78}
              height={67}
              alt="Aqe Digital"
              className=""
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
