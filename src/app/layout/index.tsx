'use client';

import { Layout, message } from 'antd/es';
import React, { useEffect, useState } from 'react';
import Sidebar from './sidebar/sidebar';
import Header from './header/header';
import LoginPage from '../(auth)/login/page';
// import RegisterPage from '../(auth)/register/page';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Cookies from 'js-cookie';
import { useDispatch, useSelector } from 'react-redux';
import { checkValidPath, isResetTokenAvailable } from '@/utils/functions/commonFunction';
import ParentChild from './ParentChild';
import useFetchData from '@/utils/api/customFetchData';
import Loader from '@/component/commons/loader/Loader';
import { timeIcon } from '@/utils/icons/icons';
import ResetPassword from '@/component/auth/ResetPassword';
import service from '@/component/commons/service/service';
import { clearAll, reduxSliceData } from '@/redux/features/reduxData';
import { persistor } from '@/redux/store/store';

const { Content } = Layout;

const MainLayout = ({ children }: any) => {
  const [loading, setLoading] = useState(true)
  const token = Cookies.get('token');
  const isSubscriptionExpired: any = Cookies.get('isSubscriptionExpired');
  const { permissionMenu, algoProcessing } = useSelector((state: any) => state.reduxData);
  const { fetchData }: any = useFetchData()
  const [resCollapsed, setResCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dataredux = useSelector((state: any) => state);
  const searchParams = useSearchParams();
  const dispatch = useDispatch()

  useEffect(() => {
      router.push(pathname); // Route to the valid path
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    return
    const checkAuthorization = async () => {
      // Check if permissionMenu is loaded
      if (!permissionMenu) {
        return; // Wait until permissionMenu is loaded
      }
      setLoading(true);
      // If the user has no permissions
      if (permissionMenu.length === 0) {
        !isResetTokenAvailable(searchParams) && router.push('/login');
        setLoading(false);
        return;
      }

      const isAuthorized = checkValidPath(pathname, permissionMenu);

      if (!isAuthorized) {
        const redirectPath = pathname === '/' ? '/' : '/404';

        router.replace(redirectPath);
        setTimeout(() => {
          setLoading(false);
        }, 1000);
        if (redirectPath === '/404') {
          await router.push('/404');

          setTimeout(() => {
            setLoading(false);
          }, 1000);
        }
      }
      else {
        const trimmedPath = pathname === '/' ? '/' : pathname.replace('/', '');
        await router.push(trimmedPath); // Route to the valid path
        router.refresh();
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }

    };

    if (permissionMenu !== undefined) {
      // checkAuthorization();
    }

    //REMOVE BELOW CODE AFTER PERMISSION WISE RESTRICTION ::

  
  }, [permissionMenu, router]);


  useEffect(() => {
    if (dataredux?._persist?.rehydrated) {
      dispatch(clearAll());  // Clear the Redux state
      persistor.purge();      // Clear persisted storage
    }
  }, [dataredux?._persist?.rehydrated])

  // If user is on login or register page, show the respective page
  const rolePermiListing = async () => {

    const sidebarRes = await fetchData(service.API_URL.form.listing)

    if (sidebarRes?.apiData?.menu?.length > 0) {
      if (sidebarRes?.apiData?.userDteials) {
        dispatch(reduxSliceData({ key: 'userData', data: sidebarRes?.apiData?.userDteials }))
      }

      if (isSubscriptionExpired == true) {
        const filteredMenu = sidebarRes?.apiData?.menu?.filter((item: any) => item.formGroupName === 'Subscription');
        if (filteredMenu?.length > 0) {
          dispatch(reduxSliceData({ key: 'permissionMenu', data: filteredMenu }))
        }
      }
      else {
        dispatch(reduxSliceData({ key: 'permissionMenu', data: sidebarRes?.apiData?.menu }))
      }
    } else {

      Cookies.remove('token')
      Cookies.remove('refreshToken')
      dispatch(clearAll())
      setTimeout(() => {
        router.push('/login');
      }, 1000)
      dispatch(reduxSliceData({ key: 'permissionMenu', data: [] }))
    }


  }

  // useEffect(() => {
  //   if (token) {
  //     rolePermiListing()
  //   }
  //   else if (!isResetTokenAvailable(searchParams)) {
  //     router.push('/login')
  //   }
  // }, [token])

  if (pathname === '/login') {
    return <LoginPage />;
  }
  // if (pathname === '/register') {
  //   return <RegisterPage />;

  // }
  if (pathname.startsWith('/reset-password')) {
    return <ResetPassword />;
  }

  // Once authenticated, render the main layout
  return !['/login', '/register'].some(route => pathname.startsWith(route)) ? (
    <>
      {loading ? <Loader /> :
        <Layout className="min-h-screen bg-gray-light dark:bg-dark-blue flex-row">
          <Sidebar resCollapsed={resCollapsed} />
          <Layout className="px-5 py-5 bg-gray-light dark:bg-dark-blue">
            <Header resCollapsed={resCollapsed} setResCollapsed={setResCollapsed} />
            {
              pathname === '/hmi-production' && algoProcessing &&
              <div className='hmi-pending-text'>
                <span className='pending-btn'> {timeIcon} Cannot start another PO while the scheduler is running.</span>
              </div>
            }
            <Content className="mt-[20px] rounded-[1rem] bg-white max-h-full overflow-auto block-main dark:bg-dark-gray-200">
              <ParentChild children={children} />
            </Content>
          </Layout>
        </Layout>
      }
    </>
  ) : null;
};

export default MainLayout;
