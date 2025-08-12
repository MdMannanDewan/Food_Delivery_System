import Image from "next/image";

type props = {
    icon:string;
    title:string;
    description:string
}

const FeatureCart = ({icon, title , description}: props) => {
    return (
        <div className="">
            <Image src={icon} alt="icon" width={100} height={100} className="mx-auto object-contain" />
            <h1 className="mt-8 text-lg font-bold text-center">{title}</h1>
            <p className="text-center sm:w-[80%] mx-auto text-gray-700 dark:text-gray-300 mt-3 text-sm">{description}</p>
        </div>
    );
};

export default FeatureCart;