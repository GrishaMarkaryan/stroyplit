import { FaPhoneAlt } from "react-icons/fa";
import { company } from "@/app/_data/company";
import PhoneList from "./phone-list";

export default function Contacts() {
    return (
        <div className="hidden lg:flex lg:flex-row gap-3 xl:gap-8 min-[1600px]:gap-16 lg:mr-5">
            <div className="hidden xl:flex items-center gap-2 text-sm">
                <div>
                    <div className="flex font-semibold"> {company.city} </div>
                    <div className="whitespace-nowrap"> {company.settlement} </div>
                    <div className="whitespace-nowrap"> {company.street} </div>
                </div>
            </div>

            <div className="flex flex-row justify-center items-center gap-4 mr-8 min-[1600px]:mr-16">
                <FaPhoneAlt aria-hidden />
                <div className="flex flex-col text-sm">
                    <div className="font-semibold whitespace-nowrap"> Связаться с нами </div>
                    <PhoneList />
                </div>
            </div>
        </div>
    )
}
