import { Link } from 'react-router-dom'
import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import SocalIcons from '@/components/ui/socalIcons';
import {addresses, phones} from "@/components/constants/constants.js";
import {emails} from "@/components/constants/constants.js";

const TopHeader = () => {
    const rAddress = addresses.find(address => address.key === "Rockaway");
    const contactEmail = emails.find(email => email.key === "GeneralContact");
    const phoneNumber = phones.find(phone => phone.key === "GeneralPhoneNum");

    return (
        <div id="top-header" className="bg-destructive sm:block hidden">
            <div className="container">
                <div className="flex lg:flex-row flex-col justify-between items-center gap-2 py-[13px]">
                    <div>
                        <ul className="flex gap-7.5">
                            <li className='text-cream-foreground flex items-center gap-4'>
                                <FaPhone /> <Link to={"#"}>{phoneNumber.phone}</Link>
                            </li>
                            <li className='text-cream-foreground flex items-center gap-4'>
                                <FaEnvelope /> <Link to={"#"}>{contactEmail.email}</Link>
                            </li>
                            <li className='text-cream-foreground flex items-center gap-4'>
                                <FaLocationDot />
                                <span>{
                                    rAddress.addressLine1 + ", " +
                                    rAddress.city + ", " +
                                    rAddress.state + ", " +
                                    rAddress.zip
                                }
                                </span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <SocalIcons className={"text-xs"}/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TopHeader