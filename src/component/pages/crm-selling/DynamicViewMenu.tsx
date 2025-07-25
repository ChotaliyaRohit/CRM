// components/ListViewDropdown.tsx
import React, { useState } from 'react';
import { Dropdown, Button, Menu, message } from 'antd/es';
import { UnorderedListOutlined, DownOutlined } from '@ant-design/icons';

export const ListViewMenu = {
    items: [
        { key: '1', label: 'Dashboard View' },
        { key: '2', label: 'Report View' },
        { key: '3', label: 'Kanban View' },
        { key: '4', label: 'Image View' },
    ],
};

const ListViewDropdown: React.FC = () => {
    const [selectedLabel, setSelectedLabel] = useState('List View');

    const handleMenuClick = ({ key }: any) => {
        const selected = ListViewMenu.items.find(item => item.key === key);
        if (selected) {
            setSelectedLabel(selected.label);
            console.log('List View Selected:', selected.label);
            message.info(`View changed to: ${selected.label}`);
        }
    };

    return (
        <Dropdown
            menu={{
                items: ListViewMenu.items,
                onClick: handleMenuClick,
            }}
            trigger={['click']}
        >
            <Button icon={<UnorderedListOutlined />} className="btn-outline btn-listview">
                {selectedLabel} <DownOutlined />
            </Button>
        </Dropdown>
    );
};

export default ListViewDropdown;
