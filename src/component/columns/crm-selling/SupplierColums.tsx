import SwitchComponent from "@/component/commons/switchComponent/SwitchComponent";
import { assignToOptions, leadStatusOptions, sourceTypeOptions, statusOptions } from "@/utils/constant";
import { rolePermiListArray } from "@/utils/functions/commonFunction";
import { useDispatch, useSelector } from "react-redux";
import { COMMON_TEXTS } from "@/utils/enums";
import { editIcon, dltIcon, vieweyeIcon } from "@/utils/icons/icons";
import { Flex, Button, message } from "antd/es";
import { reduxSliceData, addOpenModal } from "@/redux/features/reduxData";
import { useRouter } from "next/navigation";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { HeartOutlined } from "@ant-design/icons";
export const SupplierColums = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { fieldPermissions, currentModule } = useSelector(
    (state: any) => state.reduxData
  );
  const handleClick = (id: any, eventType: string) => {
    if (eventType === COMMON_TEXTS.DELETE) {
      dispatch(reduxSliceData({ key: "deleteModalId", data: id }));
      dispatch(addOpenModal("deleteModal"));
    } else if (eventType == COMMON_TEXTS.LIKE) {
      message.info(`${id} liked successfully!`);
    } else {
      router.push(`/${currentModule}/${eventType}/${id}`);
      dispatch(reduxSliceData({ key: "eventType", data: eventType }));
      dispatch(reduxSliceData({ key: "eventId", data: id }));
    }
  };
  return [
  
    {
      title: "Supplier Name",
      dataIndex: "supplierName",
      key: "supplierName",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: "Enter Supplier Name",
        validateAsString: true,
        required: true,
        max: 50,
      },
    },
    {
      title: "Raw Material",
      dataIndex: "rawMaterial",
      key: "rawMaterial",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: "Enter Raw Material",
        validateAsString: true,
        required: true,
        max: 50,
      },
    },
    {
      title: "Material Grade",
      dataIndex: "materialGrade",
      key: "materialGrade",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
       inputPlaceholder: "Enter Material Grade",
        validateAsString: true,
        required: true,
        max: 50,
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      editable: true,
      inputComponent: SelectBox,
      inputProps: {
        selectOptions: statusOptions,
        selectPlaceholder: "Select Status",
        keyField: "value",
        valueField: "label",
        required: true,
      },
    },
   
    {
      title: "Action",
      dataIndex: "action",
      width: 180,
      key: "action",
      render: (_: any, record: any) => {
        const canUpdate = rolePermiListArray(fieldPermissions, "U");
        const canDelete = rolePermiListArray(fieldPermissions, "D");
        return (
          <Flex gap={15} className="action-icon">
            <Button
              title="View"
              className="btn-outline"
              onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}
            >
              {vieweyeIcon}
            </Button>

            {canUpdate && (
              <Button
                title="Edit"
                onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)}
                className="btn-outline"
              >
                {editIcon}
              </Button>
            )}
            {canDelete && (
              <Button
                title="Delete"
                className="btn-outline"
                onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}
              >
                {" "}
                {dltIcon}{" "}
              </Button>
            )}
            <Button
              title="Like"
              onClick={() => handleClick(record.key, COMMON_TEXTS.LIKE)}
              className="btn-outline"
            >
              <HeartOutlined />
            </Button>
          </Flex>
        );
      },
    },
  ];
};
