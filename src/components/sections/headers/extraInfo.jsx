import SocalIcons from '@/components/ui/socalIcons';
import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import {addresses, phones} from "@/components/constants/constants.js";
import {emails} from "@/components/constants/constants.js";

const ExtraInfo = () => {
    const rAddress = addresses.find(address => address.key === "Rockaway");
    const contactEmail = emails.find(email => email.key === "GeneralContact");
    const phoneNumber = phones.find(phone => phone.key === "GeneralPhoneNum");

    return (
        <div className="mt-5">
            <div>
                <h4 className="text-xl font-bold text-[#385469]">Contact Info</h4>
                <ul className="mt-5 flex flex-col gap-[15px]">
                    <li className='flex items-center gap-2'>
                        <FaPhone className="text-primary-foreground" /> <a href="" className="ml-2.5">{phoneNumber.phone}</a>
                    </li>
                    <li className='flex items-center gap-2'>
                        <FaEnvelope className="text-primary-foreground" /> <a href="" className="ml-2.5">{contactEmail.email}</a>
                    </li>
                    <li className='flex items-center gap-2'>
                        <FaLocationDot className="text-primary-foreground" /> <span className="ml-2.5">{
                        rAddress.addressLine1 + ", " +
                        rAddress.city + ", " +
                        rAddress.state + ", " +
                        rAddress.zip
                    }</span>
                    </li>
                </ul>
            </div>
            <div className="mt-5 mb-6">
                <a href="" className="bg-primary text-cream-foreground rounded-md sm:flex hidden items-center gap-2.5  btn after:bg-green"> Get A Quote <span><i className="fa-solid fa-arrow-right"></i></span> </a>
            </div>
            <SocalIcons className={"w-11 h-11 bg-white text-muted-foreground"} />
        </div>
    )
}

export default ExtraInfo