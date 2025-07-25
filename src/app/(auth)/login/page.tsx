'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import type { FormProps } from 'antd/es'
import { Button, Carousel, Form, message } from 'antd/es'
import InputBox from '@/component/commons/commonInput/Input'
import useFetchData from '@/utils/api/customFetchData'
import { getCookie, isResetTokenAvailable, setCookie } from '@/utils/functions/commonFunction'
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation'
import Cookies from 'js-cookie';
import CryptoJS from "crypto-js";
import { useDispatch, useSelector } from 'react-redux';
import ForgotPasswordModal from '@/component/auth/ForgotPassword';
import ResetPassword from '@/component/auth/ResetPassword';
import Loader from '@/component/commons/loader/Loader';
import service from '@/component/commons/service/service'
import { addOpenModal, addCloseModal } from '@/redux/features/reduxData'
// import unit1 from '../../../../public/images/login_images/Unit1.jpg'
// import unit2 from '../../../../public/images/login_images/Unit2.jpg'
// import unit3 from '../../../../public/images/login_images/Unit3.jpg'
// import unit4 from '../../../../public/images/login_images/Unit4.jpg'
// import shaktimanLogo from '../../../../public/images/shaktimanLogo.png'


type FieldType = {
  userName: string
}
const LoginPage = () => {
  // const sliderImages = [unit1, unit2, unit3, unit4];
  const router = useRouter();
  const token = getCookie("token")
  const { loginApiData, fetchData, addData }: any = useFetchData()
  const [loader, setLoading] = useState(false)
  const [loaderForgotPassword, setLoaderForgotPassword] = useState(false)
  const [holidayData, setHolidayData] = useState([])
  const [upcomingHolidays, setUpcomingHolidays] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pageloader, setPageLoading] = useState(true);
  const pathname = usePathname();
  const searchParams = useSearchParams();


  const [dateTime, setDateTime] = useState({
    dayOfWeek: '',
    month: '',
    day: '',
    time: '',
  })



  useEffect(() => {
    if (token) {
      router.push('/');
    }
    else if (!isResetTokenAvailable(searchParams)) {
      router.push('/login');
    }
    const updateTime = () => {
      const now = new Date()
      const dayOfWeek = now.toLocaleDateString('en-US', { weekday: 'short' })
      const month = now.toLocaleDateString('en-US', { month: 'short' })
      const day: any = now.getDate()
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

    setTimeout(() => {
      setPageLoading(false)
    }, 1000)
    // Update every second
    updateTime()
    const intervalId = setInterval(updateTime, 1000)
    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {

    const getHolidays = async () => {
      const holidayData = await fetchData(service?.API_URL?.holidays.listing);
      if (holidayData?.apiStatus) {
        setHolidayData(holidayData?.apiData);
        // filterUpcomingHolidays(holidayData?.apisData);
      } else {
        setHolidayData([]);
      }
    };




    getHolidays();
  }, []);

  const encrypt = (plaintext: any) => {
    var key = CryptoJS.enc.Utf8.parse(process.env.NEXT_PUBLIC_PASSWORD || '');
    let iv = CryptoJS.lib.WordArray.create(key.words.slice(0, 4));

    // Encrypt the plaintext
    var cipherText = CryptoJS.AES.encrypt(plaintext, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    return cipherText.toString();
  }

  const onFinish: FormProps<FieldType>['onFinish'] = async (data: any) => {
    setLoading(true)
    let body = {
      ...data,
      password: encrypt(data?.password)
    }

    const loginRes = await loginApiData(body, service?.API_URL?.login.listing)
    if (loginRes?.apiStatus) {
      setTimeout(() => {
        Cookies.set('token', loginRes?.apiData?.accessToken);
        Cookies.set('refreshToken', loginRes?.apiData?.refreshToken, { expires: 3650 }); // Setting token in cookies with an expiration of 7 days
        // const selectedMenu = Cookies.get('selectedMenu');
        Cookies.set('isSubscriptionExpired', loginRes?.apiData?.isSubscriptionExpired);

        if (loginRes?.apiData?.isSubscriptionExpired) {
          message.warning('Your subscription has expired. Please renew to continue accessing premium features.');
        }

        router.push(Cookies.get('selectedMenu') || '/');
        setLoading(true)
      }, 1000)


    } else {
      message.error(loginRes?.data?.apiErrorData ?? 'Please wait for a while and try again later')
      setTimeout(() => {
        setLoading(false)
      }, 1000)
    }
  }

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (
    errorInfo,
  ) => { }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 500, // 0.5 seconds
    arrows: false,
  };
  const { userData } = useSelector((state: any) => state.reduxData);

  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const modals = useSelector((state: any) => state.modals);
  const handleForgotPassword = () => {
    dispatch(addOpenModal('forgotPasswordModal'))
  };
  const handleCancel = () => {
    dispatch(addCloseModal('forgotPasswordModal'));
  };

  const onResetClick: FormProps<FieldType>['onFinish'] = async (data) => {
    setLoaderForgotPassword(true);
    const body = {
      userName: data?.userName?.trim(),
    }
    try {
      const addDataRes = await addData(body, service?.API_URL?.login?.forgotPassword);
      if (addDataRes?.apiStatus) {
        setLoaderForgotPassword(false);
        form.resetFields();
        dispatch(addCloseModal('forgotPasswordModal'));
      }
      else {
        setLoaderForgotPassword(false);
      }

    } catch (error) {
      // Handle error (e.g., display error message)
    } finally {
    }


  };

  useEffect(() => {
    if (modals.forgotPasswordModal == false) {
      form.resetFields();
    }
  }, [modals.forgotPasswordModal, loader]);



  // if (isResetTokenAvailable(searchParams)) {
  //   return <ResetPassword />;
  // }



  return (
    <>
      {
        pageloader ? <Loader /> :
          <div className="login_layout flex">
            <div className="login_left_part w-full">
              <div className="demo-logo-vertical">
                <Image
                  src={'/images/logo.svg'}
                  width={500}
                  // src={shaktimanLogo}
                  // width={700}
                  height={500}
                  alt="AlpineMach"
                  // className="w-[auto] max-h-[85px]"
                  className="h-[30px] w-[auto]"
                />
              </div>
              <div className="login_banner mt-8">
                <Carousel autoplay infinite autoplaySpeed={2500} dots={true} effect="scrollx">
                  {[...Array(2)].map((_, index) => (
                    <div key={index}>
                      <Image
                        src={'/images/login_sc.svg'}
                        width={907}
                        height={582}
                        alt="AlpineMach"
                        className=""
                      />
                    </div>
                  ))}
                  {/* {sliderImages?.map((image, index) => (
                    <div key={index}>
                      <Image
                        src={image}
                        height={540}
                        alt={`Slide ${index + 1}`}
                        className=""
                      />
                    </div>
                  ))} */}
                </Carousel>
              </div>
              <div className="left_description flex">
                <div className="left_time-wrrap w-full">
                  <span>
                    <strong>{dateTime.dayOfWeek}</strong> {dateTime.month}
                  </span>
                  <h1>{dateTime.day}</h1>
                  <p>{dateTime.time}</p>
                </div>

                <div className="left_leave-wrap w-full">
                  {/* {upcomingHolidays?.map((holiday) => (
              <div className="leave_details flex" key={holiday?.holidayId}>
                <span>
                  <strong>
                    {new Date(holiday?.startDate).getDate()}
                  </strong>{' '}
                  {new Date(holiday.startDate).toLocaleDateString('en-US', {
                    month: 'short',
                    weekday: 'short',
                  })}
                </span>
                <p>{holiday?.holidayName}</p>
              </div>
            ))} */}


                  <Carousel autoplay autoplaySpeed={3000} dots={true} effect="scrollx">
                    {upcomingHolidays.map((group: any, index: any) => (
                      // <div key={index} className="p-[7px]"></div>
                      <div key={index} className="p-4">
                        {group.map((holiday: any) => (
                          <div className="leave_details flex" key={holiday?.holidayId}>
                            <span>
                              <strong>{new Date(holiday?.startDate).getDate()}</strong>{" "}
                              {new Date(holiday?.startDate).toLocaleDateString("en-US", {
                                month: "short",
                                weekday: "short",
                              })}
                            </span>
                            <p>{holiday?.holidayName}</p>
                          </div>
                        ))}
                      </div>
                    ))}
                  </Carousel>

                  {/* <div className="leave_details flex">
              <span>
                <strong>02</strong> OCT, WED
              </span>
              <p>Mahatma Gandhi Jayanti</p>
            </div>
            <div className="leave_details flex">
              <span>
                <strong>12</strong> OCT, SAT
              </span>
              <p>Dussehra</p>
            </div>
            <div className="leave_details flex">
              <span>
                <strong>31</strong> OCT, SAT
              </span>
              <p>Diwali/Deepavali</p>
            </div> */}
                </div>

                <div className="left_sift-time w-full">
                  <p>
                    <strong>Shift Change Notification</strong>
                  </p>
                  <p>
                    Due to an increase in production demand, all shifts will be
                    adjusted by 30 minutes starting from Monday. Morning shift will
                    now start at 7:00 AM,... <span className="read-more">More</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="login_right_part w-full text-center">
              <div className="login_form-wrap">
                <h2>Smart CRM</h2>
                <Form
                  name="basic"
                  initialValues={{ remember: true }}
                  onFinish={onFinish}
                  onFinishFailed={onFinishFailed}
                  autoComplete="off"
                >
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
                      inputDefaultValue='Admin'
                      max={50}
                    />
                  </Form.Item>

                  <Form.Item>
                    <label>
                      <strong>Password</strong>
                    </label>
                    <InputBox
                      label=""
                      name="password"
                      required
                      inputPlaceholder="Enter password"
                      max={20}
                      inputDefaultValue='Smartpps@123'
                      isPassword // New prop to specify password field
                    />
                  </Form.Item>
                  {/* <div className="form-frgt-btn">
              <button className="forgot-btn">Forgot Password?</button>
            </div> */}
                  <div className='forgot-pass-grid text-right'>
                    <Button type="link" className=" btn-primary pr-0" onClick={handleForgotPassword} >
                      Forgot Password ?
                    </Button>
                  </div>
                  <Form.Item>
                    <Button type="primary" htmlType="submit" className="btn-main"
                      loading={loader} // Enable loading spinner
                      disabled={loader} // Disable button while loading
                    >
                      Login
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
            <ForgotPasswordModal
              isOpen={modals.forgotPasswordModal}
              onClose={() => handleCancel()}
              loader={loader}
              onFinish={onResetClick}
              onFinishFailed={onFinishFailed}
              form={form}
              userData={userData}
              loaderForgotPassword={loaderForgotPassword}
            />
          </div>
      }
    </>
  )
}

export default LoginPage