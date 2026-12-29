import { company, phoneHref } from "@/app/_data/company"

export default function PhoneList({ className = "" }: { className?: string }) {
    return (
        <>
            {company.phones.map((phone) => (
                <a key={phone} href={phoneHref(phone)} className={`block w-fit whitespace-nowrap hover:underline ${className}`}>
                    {phone}
                </a>
            ))}
        </>
    )
}
