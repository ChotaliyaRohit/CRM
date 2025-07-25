import { useSelector } from "react-redux";
import InputBox from "../../../commons/commonInput/Input";
import { Space } from "antd";
import { HeartOutlined } from "@ant-design/icons";
export const AccountingTabColums = () => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'Company Name',
            dataIndex: 'title',
            key: 'title',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Title',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Defult Account',
            dataIndex: 'status',
            key: 'status',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Status',
                validateAsString: true,
            },
        },
        {
            title: 'Advance Account',
            dataIndex: 'purpose',
            key: 'purpose',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Purpose',
                validateAsString: true,
            },
        },


    ];
};
