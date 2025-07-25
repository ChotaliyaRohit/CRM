import Image from "next/image";


const PageNotFound = () => {

    return <div className="main-loader">
        <div className="page-error">
            <Image
                src="/404.png"
                alt="Loading..."
                width={600}
                className="error-img"
                height={600}
                priority
            />
        </div>
    </div>

}


export default PageNotFound;