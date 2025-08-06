import { formatModuleName } from '@/utils/functions/commonFunction'
import { ReloadOutlined, PlusOutlined, MenuOutlined, UserAddOutlined, SearchOutlined } from '@ant-design/icons'
import { Button, Divider, Drawer, Flex, Form, Select, Skeleton } from 'antd'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import DeleteModal from '@/component/commons/deleteModal/DeleteModal'
import service from '@/component/commons/service/service'
import BreadcrumbMain from '@/component/commons/breadcrumbMain/breadcrumbMain'
import ListViewDropdown from './DynamicViewMenu'
import MoreOptionsDropdown from './MenuOptions'
import SelectBox from '@/component/commons/selectbox/selectbox'
import { CreatorIcon, TagIcon, UserIcon } from '@/utils/icons/icons'
import InputBox from '@/component/commons/commonInput/Input'
import Input from 'antd/es/input/Input'

const CrmCommonHeader = ({ isMajorModal, handleAddForm, breadCrum, isDynamicRoute = false }: any) => {
    const { currentModule, deleteModalId } = useSelector((state: any) => state.reduxData)
    const router = useRouter()

    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

    const showDrawer = () => setIsDrawerOpen(true)
    const closeDrawer = () => setIsDrawerOpen(false)

    return (
        <Flex wrap className='gap-4 items-center justify-between common-header mb-4 p-4 rounded-[1rem] shadow-md bg-white'>
            <BreadcrumbMain breadCum={breadCrum} />

            {!isDynamicRoute && (
                <div className="top-filter flex gap-3">
                    <div className="flex gap-3">
                        <div className="deadline-search-select">
                            <Input
                                placeholder="Search..."
                                value=""
                                className="tabup-search"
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

            {deleteModalId && (
                <DeleteModal deleteUrl={service?.API_URL?.unitList?.listing} />
            )}

            <Drawer
                title="Advanced Filters"
                placement="right"
                className='custom-drawer filter-drawer'
                onClose={closeDrawer}
                open={isDrawerOpen}
                width={400}
            >

                <div className='grid grid-cols-1 gap-2'>
                    <Skeleton active={true} loading={false}>
                        <div className='icon-selector mb-3'>
                            <SelectBox
                                labelIcon={UserIcon}
                                label="Assigned To"
                                name="leadOwner"
                                keyField="value"
                                valueField="label"
                                required={false}
                                selectOptions={[
                                    { value: 'Height', label: 'height' },
                                    { value: 'Weight', label: 'weight' },
                                ]}
                                selectPlaceholder="Select Assigned"
                            />
                        </div>

                        <div className='icon-selector mb-1'>
                            <SelectBox
                                labelIcon={CreatorIcon}
                                label="Created By"
                                name="leadOwner"
                                keyField="value"
                                valueField="label"
                                required={false}
                                selectOptions={[
                                    { value: 'Height', label: 'height' },
                                    { value: 'Weight', label: 'weight' },
                                ]}
                                selectPlaceholder="Select Creator"
                            />
                        </div>

                        <Divider></Divider>

                        <div className='icon-selector'>
                            <SelectBox
                                labelIcon={TagIcon}
                                label="Tags"
                                name="leadOwner"
                                keyField="value"
                                valueField="label"
                                mode={true}
                                required={false}
                                selectOptions={[
                                    { value: 'Height', label: 'height' },
                                    { value: 'Weight', label: 'weight' },
                                ]}
                                selectPlaceholder="Select Tags"
                            />
                        </div>
                    </Skeleton>
                </div>
            </Drawer>
        </Flex>
    )
}

export default CrmCommonHeader
