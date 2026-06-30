import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

export default function PhoneField({ phoneNumber, setPhoneNumber }) {
    const [selectedCountry, setSelectedCountry] = useState("VN");

    const countryCodes = {
        VN: "+84"
    };

    const handleCountryChange = (e) => {
        const value = e.target.value;
        setSelectedCountry(value);
        setPhoneNumber(countryCodes[value]);
    };

    return (
        <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Phone
            </label>

            <div className="relative">
                <div className="absolute left-0 top-0 h-full flex items-center">
                    <div className="relative">
                        <select
                            value={selectedCountry}
                            onChange={handleCountryChange}
                            className="appearance-none rounded-l-lg border-0 border-r border-gray-200 bg-transparent py-3 pr-8 pl-3.5 text-sm text-gray-700 focus:outline-none focus:ring-0 dark:border-gray-800 dark:text-gray-400"
                        >
                            <option value="VN">VN</option>
                        </select>

                        <FontAwesomeIcon
                            icon={faChevronDown}
                            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 text-xs"
                        />
                    </div>
                </div>

                <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="h-11 w-full rounded-lg border border-gray-300 bg-transparent py-3 pr-4 pl-[90px] text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                />
            </div>
        </div>
    );
}
