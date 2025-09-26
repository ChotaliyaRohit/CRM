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
import CrmFilterDrawer from './CrmFilterDrawer'
import { MODULES } from '@/utils/enums'

const CrmCommonHeader = ({
    isMajorModal,
    handleAddForm,
    breadCrum,
    isDynamicRoute = false,
    fromModule,
    deleteUrl = null,
}: any) => {
    const { currentModule, deleteModalId } = useSelector((state: any) => state.reduxData)
    const searchText = useSelector((state: any) => state.searchText)
    const router = useRouter()
    const dispatch = useDispatch()

    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

    const showDrawer = () => setIsDrawerOpen(true)
    const closeDrawer = () => setIsDrawerOpen(false)

    // ---------------------------
    // Handle search input
    // ---------------------------
    const handleSearch = (e: any) => {
        const { value } = e.target
        dispatch(setSearchText(value)) // send value directly to Redux
// optional: check value in console
    }

    return (
        <>
            <Flex wrap className='gap-4 items-center justify-between common-header mb-6 p-4 rounded-[1rem] shadow-md bg-white'>
                <BreadcrumbMain breadCum={breadCrum} />

                {!isDynamicRoute && (
                    <div className="top-filter flex gap-3">
                        <div className="flex gap-3">
                            <Input
                                placeholder="Search..."
                                prefix={<SearchOutlined />}
                                value={searchText}
                                onChange={handleSearch}
                                allowClear
                                className="tabup-search"
                            />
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
                                onClick={() => router.push(`/${currentModule?.toLowerCase()}/add/`)}
                                type="primary"
                                icon={<PlusOutlined />}
                                className="btn-blue-gredient"
                            >
                                Add {formatModuleName(currentModule)}
                            </Button>
                        )}
                    </div>
                )}

                {deleteModalId && deleteUrl && <DeleteModal deleteUrl={deleteUrl} />}
                <CrmFilterDrawer open={isDrawerOpen} onClose={closeDrawer} />
            </Flex>
        </>
    )
}

export default CrmCommonHeader
