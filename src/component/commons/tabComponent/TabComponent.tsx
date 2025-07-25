import { Tabs } from 'antd/es';
import React from 'react';

const { TabPane } = Tabs;

interface TabItem {
  key: string;
  label: string;
  children: React.ReactNode;
}

interface TabComponentProps {
  tabList: TabItem[];
  activeTab: string;
  onChangeTab: (key: string) => void;
}

const TabComponent: React.FC<TabComponentProps> = ({
  tabList,
  activeTab,
  onChangeTab,
}) => {
  return (
    <Tabs
      activeKey={activeTab}
      onChange={onChangeTab}
      className="operation-tabs"
    >
      {tabList.map((tab) => (
        <TabPane tab={tab.label} key={tab.key}>
          {tab.children}
        </TabPane>
      ))}
    </Tabs>
  );
};

export default TabComponent;
