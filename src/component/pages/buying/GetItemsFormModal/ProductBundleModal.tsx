import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";


const ProductBundleModal = () => {
    return (
        <div>
            <div className="grid grid-cols-1 gap-4">
                <InputBox
                    label="Product Bundle"
                    name="bundleName"
                    required
                    inputPlaceholder="Enter Bundle Name"
                    validateAsNumber={false}
                    validateAsString={false}
                    max={50}
                />

                <InputBox
                    label="Qty"
                    name="bundleQuantity"
                    required
                    inputPlaceholder="Enter Quantity"
                    validateAsNumber={true}
                    validateAsString={false}
                    max={9999}
                />
            </div>
        </div>
    );
}

export default ProductBundleModal;