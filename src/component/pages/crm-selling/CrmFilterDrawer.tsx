import React from 'react';
import { Drawer, Divider, Skeleton } from 'antd/es';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { UserIcon, CreatorIcon, TagIcon } from '@/utils/icons/icons';

const CrmFilterDrawer = ({ open, onClose }: { open: boolean, onClose: () => void }) => (
    <Drawer
        title="Advanced Filters"
        placement="right"
        className='custom-drawer filter-drawer'
        onClose={onClose}
        open={open}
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
);

export default CrmFilterDrawer;
