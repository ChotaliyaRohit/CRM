import React, { useState } from "react";
import { Table, Button, Modal, Form, message } from "antd";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import { RecipeMasterColumns, RecipeMasterEditColumns } from "@/component/columns/crm-selling/RecipeMasterColumn";
import CommonTableComponent from "@/component/commons/tableComponent/CommonTableComponent";
import CommonModal from "../modal/commonModal";
import { addOpenModal } from "@/redux/features/reduxData";
import { useDispatch } from "react-redux";

interface Parameter {
  name: string;
  uom: string;
  ucl: number;
  lcl: number;
  deviationAllowed: string;
  description: string;
}

interface Process {
  key: string;
  machine: string;
  processName: string;
  eligibleLoss: number;
  parameters: Parameter[];
}

interface ProcessParameterFormProps {
  parameters: Parameter[];
  setParameters: React.Dispatch<React.SetStateAction<Parameter[]>>;
}


interface ProcessInput {
  machine: string;
  processName: string;
  eligibleLoss: number;
  parameters: Parameter[];
}

const mockProcesses = [
  {
    key: "1",
    machine: "MC-001",
    processName: "Wire Draw",
    eligibleLoss: 0,
    parameters: [
      {
        name: "Big OD",
        uom: "mm",
        ucl: 12,
        lcl: 10,
        deviationAllowed: "Yes",
        description: "Allowed as per machine",
      },
      {
        name: "Mid OD",
        uom: "mm",
        ucl: 12,
        lcl: 10,
        deviationAllowed: "Yes",
        description: "Allowed as per machine",
      },
      {
        name: "Small OD",
        uom: "mm",
        ucl: 12,
        lcl: 10,
        deviationAllowed: "Yes",
        description: "Allowed as per machine",
      },
    ],
  },
  {
    key: "2",
    machine: "MC-001",
    processName: "Heading",
    eligibleLoss: 5,
    parameters: [
      {
        name: "Big OD",
        uom: "mm",
        ucl: 12,
        lcl: 10,
        deviationAllowed: "No",
        description: "-",
      },
    ],
  },
];

const mockMachineOptions = [
  { value: "MC-001", label: "MC-001" },
  { value: "MC-002", label: "MC-002" },
];

const mockProcessOptions = [
  { value: "Wire Draw", label: "Wire Draw" },
  { value: "Heading", label: "Heading" },
];

const ProcessParameterForm: React.FC<ProcessParameterFormProps> = ({
  parameters,
  setParameters,
}) => {
  const [form] = Form.useForm();
  const [editIndex, setEditIndex] = useState<number | null>(null);

  // For edit, fill form with row data
  const handleEdit = (idx: number) => {
    setEditIndex(idx);
    form.setFieldsValue(parameters[idx]);
  };

  // For delete
  const handleDelete = (idx: number) => {
    setParameters(parameters.filter((_, i) => i !== idx));
    if (editIndex === idx) {
      setEditIndex(null);
      form.resetFields();
    }
  };

  // Add or update parameter
  const handleAddOrUpdate = async () => {
    try {
      const values = await form.validateFields();
      if (editIndex !== null) {
        const updated = [...parameters];
        updated[editIndex] = values;
        setParameters(updated);
        setEditIndex(null);
      } else {
        setParameters([...parameters, values]);
      }
      form.resetFields();
      form.setFields([
        { name: "parameterName", errors: [] },
        { name: "uom", errors: [] },
        { name: "ucl", errors: [] },
        { name: "lcl", errors: [] },
        { name: "deviationAllowed", errors: [] },
        { name: "description", errors: [] },
      ]);
    } catch {}
  };

  return (
    <div>
      <Form
        form={form}
        layout="vertical"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr) 140px",
          gap: 12,
          alignItems: "end",
          marginBottom: 16,
        }}
      >
        <Form.Item
          name="parameterName"
          label="Parameter Name"
          rules={[{ required: true }]}
        >
          <InputBox
            inputPlaceholder="Enter Parameter Name"
            name="parameterName"
            required
          />
        </Form.Item>

        <Form.Item name="uom" label="UOM" rules={[{ required: true }]}>
          <InputBox inputPlaceholder="Enter UOM" name="uom" required />
        </Form.Item>

        <Form.Item name="ucl" label="UCL" rules={[{ required: true }]}>
          <InputBox inputPlaceholder="Enter UCL" name="ucl" required />
        </Form.Item>

        <Form.Item name="lcl" label="LCL" rules={[{ required: true }]}>
          <InputBox inputPlaceholder="Enter LCL" name="lcl" required />
        </Form.Item>

        <Form.Item
          name="deviationAllowed"
          label="Deviation Allowed"
          rules={[{ required: true }]}
        >
          <SelectBox
            name="deviationAllowed"
            keyField="value"
            valueField="label"
            mode={false}
            required={true}
            selectOptions={[
              { value: "Yes", label: "Yes" },
              { value: "No", label: "No" },
            ]}
            selectPlaceholder="Select Deviation Allowed"
          />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <InputBox inputPlaceholder="Enter Description" name="description" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="button"
            onClick={handleAddOrUpdate}
            style={{
              background: "#000",
              borderRadius: 6,
              minWidth: 120,
              height: 40,
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            {editIndex !== null ? "Update" : "+ Add More"}
          </Button>
        </Form.Item>
      </Form>

      
        <CommonTableComponent
        columns={RecipeMasterEditColumns()}
        data={parameters}
        allowInlineEdit={false}
        onSaveInlineEdit={() => Promise.resolve()}
        allowRowSelect={true}
        onRowSelect={() => {}}
        selectedRowKeys={[]}
        className={"table-layout-auto "}
      />
    </div>
  );
};



const ProcessRecipeTable: React.FC = () => {
  const [processes, setProcesses] = useState<Process[]>(mockProcesses);
  const [form] = Form.useForm();
  const [parameters, setParameters] = useState<Parameter[]>([]);
      const dispatch = useDispatch();

   const addProcess = (process: ProcessInput) => {
    setProcesses([
      ...processes,
      { ...process, key: String(processes.length + 1) },
    ]);
    message.success("Process added!");
  };
  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (parameters.length === 0) {
        message.error("Please add at least one parameter.");
        return;
      }
      addProcess({
        ...values,
        eligibleLoss: Number(values.eligibleLoss),
        parameters,
      });
      form.resetFields();
      setParameters([]);
    } catch {}
  };

 

  return (
    <>
    <div
      style={{
        background: "#fff",
        padding: 24,
        borderRadius: 8,
        marginBottom: 32,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 16 }}>Add Processes</span>
        <Button type="primary" onClick={() => {  dispatch(addOpenModal('commanModal'));} }>
          Add Row
        </Button>
      </div>

      <CommonTableComponent
        columns={RecipeMasterColumns()}
        data={processes}
        allowInlineEdit={false}
        onSaveInlineEdit={() => Promise.resolve()}
        allowRowSelect={true}
        onRowSelect={() => {}}
        selectedRowKeys={[]}
        className={"table-layout-auto "}
      />
      <div style={{ marginTop: 16 }}>
        <p>
          Total Eligible Loss:{" "}
          {processes.reduce((sum, p) => sum + p.eligibleLoss, 0)}%
        </p>
      </div>


     
    </div>
      <CommonModal
        onFinish={handleOk}
        body={
          <div style={{ padding: 32, position: "relative",width:"1680px" }}>
            <div style={{ fontWeight: 600, fontSize: 22, marginBottom: 24 }}>
              Add Process
            </div>
            <Form
              form={form}
              layout="vertical"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                marginBottom: 32,
              }}
            >
              <Form.Item
                name="selectMachine"
                rules={[{ required: true, message: "Please select Machine" }]}
              >
                <SelectBox
                  selectOptions={mockMachineOptions}
                  style={{ width: "100%" }}
                  selectPlaceholder="Select Machine"
                  label="Machine"
                  keyField="value"
                  valueField="label"
                  mode={false}
                  required={false}
                />
              </Form.Item>

              <Form.Item
                name="processName"
                rules={[{ required: true, message: "Please select Process" }]}
              >
                <SelectBox
                  selectOptions={mockProcessOptions}
                  style={{ width: "100%" }}
                  selectPlaceholder="Select Process"
                  label="Process"
                  keyField="value"
                  valueField="label"
                  mode={false}
                  required={false}
                />
              </Form.Item>

              <Form.Item
                name="eligibleLoss"
                rules={[
                  { required: true, message: "Please enter Eligible Loss" },
                ]}
                style={{ gridColumn: "1 / span 2" }} // spans both columns
              >
                <InputBox style={{ width: "50%" }} label="Eligible Loss (%)" />
              </Form.Item>
            </Form>

            {/* Add Parameters Section */}
            <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 16 }}>
              Add Parameters
            </div>
            <div
              style={{
                background: "#fff",
                borderRadius: 8,
                padding: 16,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                marginBottom: 24,
              }}
            >
              <ProcessParameterForm
                parameters={parameters}
                setParameters={setParameters}
              />
            </div>
            {/* Action Buttons */}
            <div
              style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}
            >
              <Button
                onClick={handleOk}
                type="primary"
                style={{
                  background: "#000",
                  borderRadius: 6,
                  minWidth: 120,
                  height: 40,
                  fontWeight: 600,
                  fontSize: 16,
                }}
              >
                Get Item
              </Button>
            </div>
          </div>
        }
      />
      </>
  );
};

export default ProcessRecipeTable;
