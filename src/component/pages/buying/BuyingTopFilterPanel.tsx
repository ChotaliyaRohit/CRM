import InputBox from "@/component/commons/commonInput/Input";
import { filterIcon } from "@/utils/icons/icons";
import { Button } from "antd";
import React from "react";

interface FilterModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface BuyingTopFilterPanelProps {
    handleOpenFilterModal: () => void;
}

const BuyingTopFilterPanel: React.FC<BuyingTopFilterPanelProps> = ({ handleOpenFilterModal }) => {
    return (
        <div className='flex justify-between form-inner-filter'>
            <div className='grid grid-cols-4 gap-4'>
                <InputBox label="" name="ID" required inputPlaceholder="ID" />
                <InputBox label="" name="Supplier" required inputPlaceholder="Supplier" />
                <InputBox label="" name="SupplierName" required inputPlaceholder="Supplier Name" />
                <InputBox label="" name="Company" required inputPlaceholder="Company" />
                <InputBox label="" name="Status" required inputPlaceholder="Status" />
            </div>

            <div className='flex gap-4 mt-[16px]'>
                <Button onClick={handleOpenFilterModal} className='btn-outline'>{filterIcon}Filters</Button>
                <Button className='btn-outline'>Last Updated On</Button>
            </div>
        </div>
    );
};

export default BuyingTopFilterPanel;
