import React from 'react';

function Contact() {
    return (
        <div id="contact">
            <div className="bg-transparent px-4 sm:px-6 md:px-32 lg:px-40 xl:px-68 py-6 sm:py-20 md:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl lg:mx-0 text-center lg:text-left">
                        <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-gray-900">
                            Contact
                        </h2>
                        <p className="mt-4 sm:mt-6 text-left text-base sm:text-lg md:text-lg leading-7 text-gray-600">
                            Have any questions or need assistance? Feel free to reach out to me. I'am here to connect with you and ensure all your queries are addressed.
                        </p>
                    </div>

                    <div className="mt-4 sm:mt-12 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                        {/* Email */}
                        <div className="flex gap-4 items-center">
                            <div className="flex h-16 w-16 items-center justify-center">
                                <div className="bg-blue-500 p-3 rounded-lg shadow-sm">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m0 0v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8m18 0L12 13 3 8" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="text-lg sm:text-xl font-medium text-gray-900">Email</h3>
                                <p className="text-sm sm:text-base text-gray-600">gauravkarki0927@mail.com</p>
                            </div>
                        </div>

                        {/* Call */}
                        <div className="flex gap-4 items-center">
                            <div className="flex h-16 w-16 items-center justify-center">
                                <div className="bg-green-500 p-3 rounded-lg shadow-sm">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5.5C3 14.06 9.94 21 18.5 21c.39 0 .77-.01 1.15-.04l.33-.04a1 1 0 00.33-.11l.15-.07a1 1 0 00.36-.27l.14-.14a1 1 0 00.27-.36l.07-.15a1 1 0 00.11-.33l.04-.33C21 19.23 21 18.89 21 18.5V16.62a1 1 0 00-.07-.33l-.07-.15a1 1 0 00-.27-.36l-.14-.14a1 1 0 00-.36-.27l-.15-.07a1 1 0 00-.33-.11l-.33-.04C18.77 15.01 18.39 15 18 15H17" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="text-lg sm:text-xl font-medium text-gray-900">Call</h3>
                                <p className="text-sm sm:text-base text-gray-600">+977 9827421279</p>
                            </div>
                        </div>

                        {/* WhatsApp */}
                        <div className="flex gap-4 items-center">
                            <div className="flex h-16 w-16 items-center justify-center">
                                <div className="bg-green-600 p-3 rounded-lg shadow-sm">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.3a9 9 0 11-9-9 8.96 8.96 0 019 9zM15.67 11.33l-1.22-.36a.5.5 0 00-.58.27l-.47.85a.5.5 0 00.16.67l.83.56a.5.5 0 00.67-.13l.36-.58a.5.5 0 00-.19-.48z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="text-lg sm:text-xl font-medium text-gray-900">WhatsApp</h3>
                                <p className="text-sm sm:text-base text-gray-600"><a className="underline text-[14px] text-green-600" href="https://wa.me/qr/NHNJOUDTJUKFP1">Visit</a></p>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="flex gap-4 items-center">
                            <div className="flex h-16 w-16 items-center justify-center">
                                <div className="bg-red-500 p-3 rounded-lg shadow-sm">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21C15.866 21 19 17.866 19 14c0-4-7-13-7-13S5 10 5 14c0 3.866 3.134 7 7 7zM12 11a2 2 0 100-4 2 2 0 000 4z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="text-lg sm:text-xl font-medium text-gray-900">Address</h3>
                                <p className="text-sm sm:text-base text-gray-600">Drivertole, Rupandehi</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
