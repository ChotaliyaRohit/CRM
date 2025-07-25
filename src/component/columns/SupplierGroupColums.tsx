import { useSelector } from "react-redux";
import InputBox from "../commons/commonInput/Input";
import { Checkbox, Space } from "antd";
import { CommentOutlined, HeartOutlined } from "@ant-design/icons";
export const SupplierGroupColums = () => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'Present Supplier Group',
            dataIndex: 'presentSupplierGroup',
            key: 'title',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Present Supplier Group',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Is Group',
            dataIndex: 'isGroup',
            key: 'isGroup',
            editable: true,
            inputComponent: Checkbox,
            inputProps: {}, // Checkbox doesn't need placeholder
            render: (value: boolean) => <Checkbox checked={value} />,
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: any, record: any) => (
                <Space>
                    <span>{record.daysAgo}</span>
                    <CommentOutlined />
                    <HeartOutlined color="red" />
                </Space>
            ),
        },

    ];
};
