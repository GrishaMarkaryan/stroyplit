import { company } from "@/app/_data/company"
import PhoneList from "@/app/_components/phone-list"

export default function OurContacts() {
    return (
        <div className="flex flex-col px-[10%] py-14">
            <div className="text-3xl pb-12"> КОНТАКТЫ </div>
            <div className="pb-6">
                <div className="flex flex-col md:flex-row gap-7 md:gap-16 md:mr-5">
                    <div className="flex r gap-2">
                        <div>
                            <div className="flex font-semibold"> {company.city} </div>
                            <div className="text-lg"> {company.street} </div>
                        </div>
                    </div>

                    <div className="flex flex-row md:justify-center items-center gap-4 mr-8">
                        <div className="flex flex-col md:text-lg">
                            <div className="font-medium md:font-semibold"> Связаться с нами </div>
                            <PhoneList className="text-green-700 py-1.5 md:py-0" />
                        </div>
                    </div>
                </div>            </div>
            <div className="relative overflow-hidden">
                <iframe src="https://yandex.ru/map-widget/v1/?from=mapframe&ll=38.171689%2C56.369337&mode=search&oid=47859331974&ol=biz&source=mapframe&utm_source=mapframe&z=16.67" width="100%" height="400"></iframe>
            </div>
        </div>
    )
}