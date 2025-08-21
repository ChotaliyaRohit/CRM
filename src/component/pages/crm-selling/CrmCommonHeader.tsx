'use client'
import { formatModuleName } from '@/utils/functions/commonFunction'
import { ReloadOutlined, PlusOutlined, MenuOutlined, SearchOutlined } from '@ant-design/icons'
import { Button, Flex, Input } from 'antd/es'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import DeleteModal from '@/component/commons/deleteModal/DeleteModal'
import { addOpenModal, setSearchText } from '@/redux/features/reduxData'
import BreadcrumbMain from '@/component/commons/breadcrumbMain/breadcrumbMain'
import ListViewDropdown from './DynamicViewMenu'
import MoreOptionsDropdown from './MenuOptions'
import CommonModal from '@/component/commons/modal/commonModal'
import FollowUpForm from '@/component/forms/crm-selling/FollowUpFormFilds'
import { MODULES } from '@/utils/enums'
import CrmFilterDrawer from './CrmFilterDrawer'

const CrmCommonHeader = ({
    isMajorModal,
    handleAddForm,
    breadCrum,
    isDynamicRoute = false,
    fromModule,
    deleteUrl = null,
}: any) => {
    const { currentModule, deleteModalId } = useSelector((state: any) => state.reduxData)
    const searchText = useSelector((state: any) => state.searchText);
    const router = useRouter()
    const dispatch = useDispatch();

    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

    const showDrawer = () => setIsDrawerOpen(true)
    const closeDrawer = () => setIsDrawerOpen(false)
    const handleSearch = (e: any) => {
        const { value } = e?.target;
        dispatch(setSearchText(value?.trimStart()));
    };

    return (
        <>
            <Flex wrap className='gap-4 items-center justify-between common-header mb-6 p-4 rounded-[1rem] shadow-md bg-white'>
                <BreadcrumbMain breadCum={breadCrum} />
                {fromModule === MODULES.LEAD && <Button onClick={() => dispatch(addOpenModal('commanModal'))}>Follow Up</Button>}

                {!isDynamicRoute && (
                    <div className="top-filter flex gap-3">
                        <div className="flex gap-3">
                            <div className="deadline-search-select">
                                <Input
                                    placeholder="Search..."
                                    prefix={<SearchOutlined />}
                                    value={searchText}
                                    onChange={handleSearch}
                                    className="tabup-search"
                                    allowClear
                                />
                            </div>
                            <ListViewDropdown />
                            <Button className="btn-outline" icon={<ReloadOutlined />} />
                            <MoreOptionsDropdown />
                            <Button
                                icon={<MenuOutlined />}
                                className="btn-outline"
                                onClick={showDrawer}
                            >
                                Filters
                            </Button>
                        </div>

                        {isMajorModal ? (
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                className="btn-main"
                                onClick={handleAddForm}
                            >
                                Add {formatModuleName(currentModule)}
                            </Button>
                        ) : (
                            <Button
                                onClick={() => {
                                    router.push(`/${currentModule?.toLowerCase()}/add/`)
                                }}
                                type="primary"
                                icon={<PlusOutlined />}
                                className="btn-blue-gredient"
                            >
                                Add  {formatModuleName(currentModule)}
                            </Button>
                        )}
                    </div>
                )}

                {deleteModalId && deleteUrl && (
                    <DeleteModal deleteUrl={deleteUrl} />
                )}

                <CrmFilterDrawer open={isDrawerOpen} onClose={closeDrawer} />
            </Flex>
            {/* <CommonModal
                className="edit-modal"
                title="Follow Up"
                body={
                    FollowUpForm()
                }
                onFinish={() => { }}
            /> */}
        </>
    )
}

export default CrmCommonHeader

// JUST FOR THE REFERENCE OF GETTING MODULE WISE DATA ::

// const moduleData = useSelector((state: any) => state.reduxData?.[`${currentModule}_data`]) || [];
// console.log(moduleData, 'moduleData');