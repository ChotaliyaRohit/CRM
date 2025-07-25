// components/MoreOptionsDropdown.tsx
import React from 'react';
import { Button, Dropdown, Menu, message } from 'antd/es';
import { MoreOutlined } from '@ant-design/icons';

const handleMenuClick = ({ key }: any) => {
    console.log('Selected Option:', key);
    message.info(`You selected: ${key}`);
};

const MoreOptionsDropdown: React.FC = () => {
    const menu = (
        <Menu onClick={handleMenuClick}>
            <Menu.Item key="Import">Import</Menu.Item>
            <Menu.Item key="User Permission">User Permission</Menu.Item>
            <Menu.Item key="Role Permission Manager">Role Permission Manager</Menu.Item>
            <Menu.Item key="Customize">Customize</Menu.Item>
            <Menu.Item key="Toggle Sidebar">Toggle Sidebar</Menu.Item>
            <Menu.Item key="List Settings">List Settings</Menu.Item>
        </Menu>
    );

    return (
        <Dropdown overlay={menu} trigger={['click']}>
            <Button className="btn-outline" icon={<MoreOutlined />} />
        </Dropdown>
    );
};

export default MoreOptionsDropdown;
