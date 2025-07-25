'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash';
import { SearchOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import './sidebar.scss';
import { Input, MenuProps, Typography, Button, Layout, Menu } from 'antd/es';
import Image from 'next/image';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { sidebarIcon } from '@/utils/functions/commonFunction';
import PPCLogo from '../../../../public/images/Smart PPS.svg';
import LogoIcon from '../../../../public/logo.png';
import Logo from '../../../../public/ppsLogo2.png';
import useFetchData from '@/utils/api/customFetchData';
import sidebarMenuArray from './sidebarMenuArray';
import service from '@/component/commons/service/service';
import { addCloseModal, pagination, reduxSliceData } from '@/redux/features/reduxData';


const { Sider } = Layout;
const { Title } = Typography;

const Sidebar = ({ resCollapsed }: any) => {
  const modals = useSelector((state: any) => state.modals);
  const router = useRouter();
  const dispatch = useDispatch()
  const pathname = usePathname();
  const params = useParams();

  const { getQueryFetch }: any = useFetchData();
  const themeColor = useSelector((state: any) => state.reduxData.theme);
  const { permissionMenu, selectedMenuItem, selectedFormId, sidebarAllMenu } = useSelector((state: any) => state.reduxData);

  const sidebarMenu = sidebarMenuArray;


  // const [sidebarMenu, setSideBarMenu] = useState([])
  const [collapsed, setCollapsed] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [themeColorData, setThemeColorData] = useState('');

  const [breakpoint, setBreakpoint] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState<any>([]);
  const [openKeys, setOpenKeys] = useState(['sub8']);

  const handleMenuItemClick = async (link: any, formId: any) => {
    // dispatch(reduxSliceData({ key: 'loadingApiStatus', data: true }))
    try {
      Cookies.set('selectedMenu', link);
      !pathname.includes('dashboard') && dispatch(reduxSliceData({ key: 'fromDashboard', data: { filteredDate: null, isRedirect: false } }))


      dispatch(pagination({ pageSize: process.env.NEXT_PUBLIC_TABLE_PAGE, pageIndex: 1 }));

      if (formId) {
        const queryParams = { formId };
        // Fetch sidebar permissions
        const sidebarPermission = await getQueryFetch(queryParams, service.API_URL.rolePermissions.getFormId);
        dispatch(reduxSliceData({
          key: 'fieldPermissions',
          data: sidebarPermission?.[0]?.formGroups[0]?.forms?.[0]?.fieldPermissions || []
        }));
      }

      // Update unit status in Redux
      dispatch(reduxSliceData({ key: 'unitStatus', data: true }));

      setSelectedKeys([link]);

      dispatch(reduxSliceData({ key: 'selectedMenuItem', data: link }));
      dispatch(reduxSliceData({ key: 'selectedFormId', data: formId }));
      dispatch(reduxSliceData({ key: 'currentPageMode', data: null }));
      router.push(link);
    } catch (error) {
      console.error("Error in handleMenuItemClick:", error);
    }
  };

  useEffect(() => {
    if (modals?.filterModal) {
      dispatch(addCloseModal('filterModal'));
    }
    if (modals?.crmCommonModal) {
      dispatch(addCloseModal('crmCommonModal'));
    }
    let mode = null;
    if (pathname.includes('edit') || params?.type === 'edit') mode = 'edit';
    if (pathname.includes('view') || params?.type === 'view') mode = 'view';
    if (pathname.includes('add')) mode = 'add';
    dispatch(reduxSliceData({ key: 'currentPageMode', data: mode }));
  }, [pathname])
  const findFormByLink = (data: any, link: any) => {
    return data?.map((group: any) => group.forms)?.flat()?.find((form: any) => form.formLink === link) || null;
  };


  useEffect(() => {
    const result = findFormByLink(permissionMenu, pathname);

    let savedFormId = ''
    let savedLink = ''

    if (selectedFormId && selectedMenuItem) {
      savedFormId = selectedFormId;
      savedLink = selectedMenuItem;
    }
    else {
      savedFormId = result?.formId;
      savedLink = result?.formLink;
    }

    if (savedFormId && savedLink) {
      handleMenuItemClick(pathname, savedFormId);
    }
  }, []);

  useEffect(() => {
    if (permissionMenu?.length > 0) {
      dispatch(reduxSliceData({ key: 'sidebarMenu', data: permissionMenu }));
    }
  }, [permissionMenu])

  useEffect(() => {
    const activeGroup: any = sidebarMenu?.find((group: any) =>
      group.forms.some((form: any) => form?.formLink === pathname)
    );

    if (activeGroup) {

      setOpenKeys([`sub${activeGroup.formGroupId}`]); // Open the matching submenu
    } else {

    }
  }, [pathname, sidebarMenu]);

  const handleOpenChange = (keys: string[]) => {
    const latestOpenKey = keys.find((key) => !openKeys.includes(key));
    if (latestOpenKey) {
      setOpenKeys([latestOpenKey]);
    } else {
      setOpenKeys([]);
    }
  };


  const handleChange = (e: any) => {
    const searchTerm = e.target.value.toLowerCase();
    setSearchTerm(searchTerm);

    // Filter logic
    if (searchTerm) {
      const filteredMenu = permissionMenu?.map((group: any) => {
        const filteredForms = group?.forms?.filter((form: any) =>
          form?.displayName?.toLowerCase().includes(searchTerm)
        );
        return { ...group, forms: filteredForms };
      })
        .filter((group: any) => group?.forms?.length > 0); // Keep only groups that have matching forms
      // setSideBarMenu(filteredMenu);
      dispatch(reduxSliceData({ key: 'sidebarMenu', data: filteredMenu }));

    } else {
      // setSideBarMenu(permissionMenu);
      dispatch(reduxSliceData({ key: 'sidebarMenu', data: permissionMenu }));

    }
  };

  useEffect(() => {
    if (selectedMenuItem) {
      setSelectedKeys([selectedMenuItem]);
    }
  }, []);
  useEffect(() => {
    if (themeColor) {
      setThemeColorData(themeColor)
    }
  }, [themeColor])

  const renderMenuItems = (menu: any) =>
    menu?.map((group: any, index: any) => {
      const groupIcon = sidebarIcon(group?.formGroupName); // Get group icon dynamically
      return {
        key: `sub${group.formGroupId}`, // Subgroup key
        index: index,
        label: (
          <>
            <span className="flex gap-4 items-center">
              {groupIcon && <span className="icon-wrapper">{groupIcon}</span>}
              <span>{group?.formGroupName}</span>
            </span>
          </>
        ),
        children: [
          {
            key: `g${group.formGroupId}`, // Group key
            type: 'group', // Indicates it's a group
            children: group?.forms?.map((form: any, index: any) => {
              const formIcon = sidebarIcon(form?.displayName); // Get form icon dynamically

              return {
                key: form?.formLink, // Unique key for each form
                index: index,
                label: (
                  <>
                    <Link href={form?.formLink} prefetch={false} className={form?.formLink == pathname ? 'active-sidemenu' : ''}>
                      {form?.displayName}
                    </Link>
                  </>
                ),
                onClick: () => handleMenuItemClick(form?.formLink, form?.formId),
              };
            }),
          },
        ],
      };
    });



  return (
    <Sider
      trigger={null}
      breakpoint="xl"
      onBreakpoint={(broken) => {
        setBreakpoint(broken);
      }}
      collapsible
      collapsed={collapsed}
      className={`!bg-white dark:!bg-black ${collapsed ? '!w-[80px]' : ' xl:!w-[250px] 2xl:!w-[271px]'
        } bg-blue-50 !max-w-[unset] !min-w-[unset] !flex-[unset] block-sidebar ${breakpoint ? '!w-0' : ''} ${resCollapsed ? '!w-[250px]' : 'block-sidebar--open'} `}
    >
      <div className={`${collapsed ? 'sidebar-collapsed' : 'demo-logo-vertical mb-[1px] text-center'}`}>
        <Image
          src={collapsed ? LogoIcon : Logo}
          width={500}
          height={500}
          alt="AlpineMach"
          className="h-[auto] w-[120px]"
        />
      </div>

      <div className="block-sidebar__search mb-[17px]">
        <Input
          onChange={handleChange}
          placeholder="Filter Menu"
          prefix={<SearchOutlined />}
          className={`input-item ${themeColorData == 'dark' ? 'dark' : 'light'} ${collapsed ? 'input-item--collapsed' : ''} `}
        />
      </div>

      <Menu
        defaultSelectedKeys={['1']}
        mode="inline"
        selectedKeys={selectedKeys}
        items={renderMenuItems(sidebarMenu) || []}
        theme={`${themeColorData == 'dark' ? 'dark' : 'light'}`}
        className="border-r-0 block-sidebar__menu dark:bg-black"
        openKeys={openKeys}
        onOpenChange={handleOpenChange}
      />

      <div className="block-sidebar__toggle">
        <Button
          type="text"
          icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          className="!w-[23px] h-[56px] p-0 !text-sm rounded-r-[5px] rounded-none !bg-white dark:!bg-black dark:text-white hover:!text-blue hidden xl:block"
        />
      </div>

      <div
        className={`block-sidebar__bottom border-solid border-t-[1px] border-t-[#F2F2F2] dark:border-t-[#2E3A47] ${collapsed ? 'hidden' : 'flex'
          } pt-3  items-center flex-col`}
      >
        <Image src={PPCLogo} height={100} width={100} alt="Smart PPC" />
        <Title className="pt-2 !mb-0 text-color" level={5}>
          V 1.0
        </Title>
      </div>
    </Sider>
  );
};

export default Sidebar;
