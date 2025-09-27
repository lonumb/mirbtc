import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";

function ModalBox({ isOpen, setIsOpen, title, children, className, bodyClass }) {
    return (
        <Transition show={isOpen} as={Fragment}>
            <Dialog open={isOpen} onClose={() => { }} className={`relative z-1000 ${className || ''}`}>
                {/* 背景渐入渐出 */}
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-500"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-500"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/80" aria-hidden="true" />
                </Transition.Child>

                <div className="fixed inset-0 flex items-center justify-center p-4">
                    {/* 弹窗缩放 + 淡入动画 */}
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-500"
                        enterFrom="opacity-0 scale-95"
                        enterTo="opacity-100 scale-100"
                        leave="ease-in duration-500"
                        leaveFrom="opacity-100 scale-100"
                        leaveTo="opacity-0 scale-95"
                    >
                        <Dialog.Panel className={`relative bg-black border-2 border-[#E9BD73]/15 rounded-[12px] md:rounded-[24px]
                            shadow-xl w-full text-white transform transition-all ${bodyClass || ''}`}>
                            <Dialog.Title className="text-lg font-semibold mb-4 flex items-center">
                                {/* <span>{title || "自定义弹窗"}</span> */}
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="absolute top-3 right-4 hover:text-white transition-colors"
                                >
                                    <span className="icon p-icon-close1 !text-[20px]"></span>
                                </button>
                            </Dialog.Title>
                            {children}
                        </Dialog.Panel>
                    </Transition.Child>
                </div>
            </Dialog>
        </Transition>
    );
}

export default ModalBox;