'use client'
import TabComponent from '@/component/commons/tabComponent/TabComponent'
import React, { useState } from 'react'
import DetailsTab from './tabItems/detailsTab/DetailsTab';
import InventoryTab from './tabItems/inventoryTab/InventoryTab';
import VariantsTab from './tabItems/variantsTab/VariantsTab';
import AccountingTab from './tabItems/accountingTab/AccountingTab';
import PurchasingTab from './tabItems/purchasingTab/PurchasingTab';
import SalesTab from './tabItems/salesTab/SalesTab';
import ManufacturingTab from './tabItems/manufacturingTab/ManufacturingTab';
import QualityTab from './tabItems/qualityTab/QualityTab';
import ReservationTab from './tabItems/reservationTab/ReservationTab';
import TaxTab from './tabItems/taxTab/TaxTab';

const EditFullForm = () => {
    const [activeTab, setActiveTab] = useState('details'); // set default tab key

  const tabItems = [
    { key: 'details', label: 'Details', children: <div><DetailsTab/></div> },
    { key: 'inventory', label: 'Inventory', children: <div><InventoryTab/></div> },
    { key: 'variants', label: 'Variants', children: <div><VariantsTab/></div> },
    { key: 'Accounting', label: 'Accounting', children: <div><AccountingTab/></div> },
    { key: 'purchasing', label: 'Purchasing', children: <div><PurchasingTab/></div> },
    { key: 'sales', label: 'Sales', children: <div><SalesTab/></div> },
    { key: 'tax', label: 'Tax', children: <div><TaxTab/></div> },
        { key: 'quality', label: 'Quality', children: <div><QualityTab/></div> },
    { key: 'manufacturing', label: 'Manufacturing', children: <div><ManufacturingTab/></div> },
    { key: 'Reservation', label: 'Reservation', children: <div><ReservationTab/></div> },

  ]
  return (

 <TabComponent
      tabList={tabItems}
      activeTab={activeTab}
      onChangeTab={setActiveTab} // updates active tab on change
    />
  )
}

export default EditFullForm