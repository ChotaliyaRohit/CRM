import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { checkValidPath, isResetTokenAvailable } from '@/utils/functions/commonFunction';

const ParentChild = ({ children }: { children: any }) => {
  const router = useRouter();
  const pathName = usePathname();

  const { loadingApiStatus, permissionMenu, sidebarMenu } = useSelector((state: any) => state.reduxData);

  useEffect(() => {
    const isAuthorized = checkValidPath(pathName, sidebarMenu)
    if (pathName == '/' && !isAuthorized) {
      router.push(permissionMenu?.[0]?.forms?.[0]?.formLink || '');
    }

  }, [permissionMenu, pathName])

  const [isMounted, setIsMounted] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    // const token = Cookies.get('token');
    // setTimeout(() => {
    //   if (!token && !isResetTokenAvailable(searchParams)) {
    //     router.push('/login');
    //   } else {
    //     setIsMounted(true); 
    //   }
    // }, 100); 
        router.push('/');

        setIsMounted(true); 

  }, [router]);

  if (!isMounted) {
    return null; 
  }
  return <div className={`block-main__top py-5 px-5 ${loadingApiStatus && !['/', '/machine-shop-planning', '/qc-check', '/chart'].includes(pathName) ? 'comman-loading' : ''}`}>{children}</div>;

};

export default ParentChild;
