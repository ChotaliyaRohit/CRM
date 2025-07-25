import { useSelector } from "react-redux";
import InputBox from "../../commons/commonInput/Input";
import { Space } from "antd";
import { HeartOutlined } from "@ant-design/icons";
export const RequestForQuotation = () => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'ID',
            dataIndex: 'ID',
            key: 'ID',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter ID',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Status',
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
            title: 'Series',
            dataIndex: 'Series',
            key: 'Series',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Series',
                validateAsString: true,
            },
        },
        {
            title: 'Company',
            dataIndex: 'Company',
            key: 'Company',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Company',
            },
        },
        {
            title: 'Date',
            dataIndex: 'Date',
            key: 'Date',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Date',
            },
        },
        {
            title: '1 out 1',
            dataIndex: 'daysAgo',
            key: 'daysAgo',
            render: (text: any) => (
                <Space>
                    <span>{text}</span>
                    <HeartOutlined />
                </Space>
            ),
        },

    ];
};
