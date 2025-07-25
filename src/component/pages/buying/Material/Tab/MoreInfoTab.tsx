import SelectBox from "@/component/commons/selectbox/selectbox";





const MoreInfoTab: React.FC = () => {
    return (
        <div className="more-info-tab">
            <h2 className='' style={{ margin: "15px 0 10px 0", fontSize: "16px", fontWeight: "600" }}>Printing Details</h2>
            <div className='grid grid-cols-2 gap-4'>

                <SelectBox
                    label="Letter Head"
                    name="Letter Head"
                    keyField="value"
                    valueField="label"
                    mode={false}
                    required={false}
                    selectOptions={[
                        { value: 'Terms', label: 'Terms' },
                        { value: 'R96RTHJ-250IOPole-2', label: 'RTHJ-250IOP9-2' },
                    ]}
                    selectPlaceholder="Terms"
                />


                <SelectBox
                    label="Print Heading"
                    name="Print Heading"
                    keyField="value"
                    valueField="label"
                    mode={false}
                    required={false}
                    selectOptions={[
                        { value: 'Heading 1', label: 'Heading 1' },
                        { value: 'Heading 2', label: 'Heading 2' },
                    ]}
                    selectPlaceholder="Terms"
                />

            </div>
        </div>
    );
}
export default MoreInfoTab;