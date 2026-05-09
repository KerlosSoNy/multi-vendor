import { motion } from "framer-motion";
import { Commet } from "react-loading-indicators";

export default function LoaderPopup({ isOpen }: { isOpen: boolean, setIsOpen?: (isOpen: boolean) => void }) {
    if (!isOpen) {
        return null;
    }
    return (
        <div className="fixed inset-0 flex items-center  max-w-screen  my-container justify-center bg-black/40 backdrop-blur-sm z-[1000000000000000000]">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                onClick={(e) => e.stopPropagation()}
                className={`relative z-[4]  lg:backdrop-blur-[50px] overflow-y-auto  h-screen w-[90%] lg:w-screen my-container overflow-hidden 
                     flex flex-col justify-center items-center`}
            >
                <div className="flex flex-col items-center justify-center relative z-[10] min-h-[100vh] w-full text-center p-6">
                    <Commet color="#027FBF" size="medium" text="" textColor="" />
                </div>
            </motion.div>
        </div>
    )
}
