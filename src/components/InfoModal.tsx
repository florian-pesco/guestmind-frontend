'use client'

import { Dialog, Transition } from '@headlessui/react'
import React, { Fragment, useState } from 'react'
import Image from "next/image";

export default function InfoModal() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="">
            <button
                onClick={() => setIsOpen(true)}
                className="text-gray-600 hover:text-gray-900"
                aria-label="Info"
            >
                <Image
                    src="/icons/info.svg"
                    alt="Info"
                    width={24}
                    height={24}
                    className="text-white"
                />
            </button>

            <Transition appear show={isOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={() => setIsOpen(false)}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-200"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/30" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-200"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-100"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                                    <Dialog.Title className="text-lg font-semibold text-gray-900">
                                        Willkommen bei Guestmind
                                    </Dialog.Title>
                                    <div className="mt-2 text-sm text-gray-700">
                                        <p>
                                            Dieses Chat-System basiert auf künstlicher Intelligenz und befindet sich derzeit in der Testphase.
                                            Die Antworten können unvollständig oder fehlerhaft sein.
                                        </p>
                                        <p className="mt-2">
                                            Wir freuen uns über Feedback – vielen Dank fürs Testen!
                                        </p>
                                    </div>
                                    <div className="mt-4 space-y-2">
                                        <a href="/nutzung" className="text-blue-600 hover:underline">
                                            Nutzungsbedingungen
                                        </a>
                                        <br/>
                                        <a href="/datenschutz" className="text-blue-600 hover:underline">
                                            Datenschutz
                                        </a>
                                        <br/>
                                        <a href="/impressum" className="text-blue-600 hover:underline">
                                            Impressum
                                        </a>
                                    </div>
                                    <div className="mt-6 text-right">
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm"
                                        >
                                            Schließen
                                        </button>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    )
}
