import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faXTwitter,
    faLinkedinIn,
    faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import Section from "@/features/profile/components/Section";
import Modal from "@/features/profile/components/Modal";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useAuthStore } from "@/store/authStore";
import PhoneField from "@/features/profile/components/PhoneField";

export default function ProfilePage() {
    const [isProfileInfoModal, setIsProfileInfoModal] = useState(false);

    const { user } = useAuthStore();

    const displayName = user?.name ?? "Admin User";
    const email = user?.email ?? "";
    const phone = user?.phone ?? "";
    const position = user?.position ?? "";
    const profileImage = user?.profileImage ?? "";
    const initials = displayName
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    return (
        <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-900 transition-colors">
            <div className="mx-auto max-w-6xl space-y-6">

                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 transition">
                    <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

                        <div className="flex flex-col items-center gap-6 xl:flex-row">

                            {profileImage ? (
                                <div className="h-24 w-24 overflow-hidden rounded-full border border-gray-200 dark:border-gray-700">
                                    <img
                                        src={profileImage}
                                        alt="avatar"
                                        className="h-full w-full object-cover"
                                    />

                                </div>
                            ) : (
                                <span className="mr-1 h-24 w-24 overflow-hidden rounded-full bg-brand-500 flex items-center justify-center text-white font-semibold text-sm">
                                    {initials}
                                </span>
                            )}
                            <div className="text-center xl:text-left">
                                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                                    {displayName}
                                </h2>
                                <p className="text-gray-500 dark:text-gray-400">
                                    {position}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            {[faFacebookF, faXTwitter, faLinkedinIn, faInstagram].map(
                                (icon, i) => (
                                    <button
                                        key={i}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition"
                                    >
                                        <FontAwesomeIcon icon={icon} />
                                    </button>
                                )
                            )}
                        </div>
                    </div>
                </div>

                <Section
                    title="Personal Information"
                    onEdit={() => setIsProfileInfoModal(true)}
                    fields={[
                        { label: "First Name", value: displayName },
                        { label: "Email", value: email },
                        { label: "Phone", value: phone },
                        { label: "Vị trí", value: position },
                    ]}
                />

            </div>

            {isProfileInfoModal && (
                <Modal
                    open={isProfileInfoModal}
                    onClose={() => setIsProfileInfoModal(false)}
                    title="Edit Profile"
                >
                    <div>
                        <label
                            className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"
                        >
                            Email
                        </label>
                        <div className="relative">
                            <span className="absolute top-1/2 left-0 -translate-y-1/2 border-r border-gray-200 px-3.5 py-3 text-gray-500 dark:border-gray-800 dark:text-gray-400">
                                <FontAwesomeIcon icon={faEnvelope} className="text-gray-500 dark:text-gray-400" />
                            </span>

                            <input
                                type="text"
                                value={email}
                                disabled
                                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pl-[62px] text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                            />
                        </div>
                    </div>

                    <PhoneField />

                    <div className="mt-4 flex justify-end gap-3">
                        <button
                            onClick={() => setIsProfileInfoModal(false)}
                            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                        >
                            Cancel
                        </button>

                        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
                            Save
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    );
}