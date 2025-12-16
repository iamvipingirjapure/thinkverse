import { motion } from "motion/react";
import type { HeaderProps } from "../types/Types";

const Header: React.FC<HeaderProps> = ({
    onToggleSidebar,
}) => {
    return (
        <header className="sticky top-0 z-999 bg-white h-22 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 bg-gradient-to-r from-primary-500 to-primary-600">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onToggleSidebar}
                            className="lg:hidden block p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="w-6 h-6 text-gray-700"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>

                        <div>
                            <motion.h1
                                className="lg:hidden text-2xl text-purple-500 sm:text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text">
                                ThinkVerse
                            </motion.h1>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
