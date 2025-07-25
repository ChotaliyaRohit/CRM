import { useSelector } from "react-redux";
import InputBox from "../../commons/commonInput/Input";
import { Button, Space } from "antd";
import { HeartOutlined } from "@ant-design/icons";
import { deleteIcon, editIcon, vieweyeIcon } from "@/utils/icons/icons";

export const RequestQuotationColumn = (onhandleEdit: any, onhandleView: any, onhandleDelete: any) => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'Supplier',
            dataIndex: 'supplier',
            key: 'supplier',
        },
        {
            title: 'Contact',
            dataIndex: 'contact',
            key: 'contact',
        },
        {
            title: 'Email Address',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Send Email',
            dataIndex: 'sendEmail',
            key: 'sendEmail',
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: any, record: any) => (
                console.log('record', record),
                <div className="action-icon flex items-center">
                    <Button
                        onClick={() => onhandleEdit(record)}
                        title='Edit'
                        className=""
                    >
                        {editIcon}
                    </Button>
                    <Button
                        title='View'
                        onClick={() => onhandleView(record)}
                    >
                        {vieweyeIcon}
                    </Button>
                    <Button
                        title='Delete'
                        onClick={() => onhandleDelete(record)}
                    >
                        {deleteIcon}
                    </Button>
                </div>
            ),
        },

    ];
};
