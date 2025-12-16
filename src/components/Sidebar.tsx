import { motion } from "motion/react";



interface Topic {
    id: string;
    name: string;
    icon: string;
}

interface SidebarProps {
    topics: Topic[];
    selectedTopic: string;
    onTopicSelect: (id: string) => void;
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
    topics,
    selectedTopic,
    onTopicSelect,
    isOpen,
    onClose,
}) => {
    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-fade-in"
                    onClick={onClose}
                >
                    close
                </div>
            )}

            <aside
                className={` h-21 
          fixed lg:sticky top-0 left-0 h-screen w-72 bg-white shadow-2xl z-999999
          transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto scrollbar-hide
        `}
            >
                <div className="p-5 border-b border-gray-200 bg-gradient-to-r from-primary-500 to-primary-600">
                    <div className="flex items-center justify-between">
                        <motion.div
                            className="flex items-center gap-3"
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <motion.img src="/assets/logo.svg" className="h-12 w-12 rounded-full border-2 border-purple-500" />
                        </motion.div>
                        <motion.h1
                            className="text-2xl text-purple-500 sm:text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text">
                            ThinkVerse
                        </motion.h1>
                        <button
                            onClick={onClose}
                            className="lg:hidden block text-lightgray-500 hover:bg-white/20 relative bottom-5 right-0 rounded-lg transition-colors cursor-pointer "
                            aria-label="Close sidebar"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="lightgray"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                <nav className="p-4 space-y-2 max-h-[calc(100vh-10rem)] overflow-y-auto scrollbar-hide">
                    {topics.map((topic) => (
                        <motion.button
                            key={topic.id}
                            onClick={() => {
                                onTopicSelect(topic.id);
                                onClose();
                            }}
                            className={`
                w-full sidebar-item
                ${selectedTopic === topic.id ? 'text-purple-400' : ''} flex items-center gap-2 justify-around cursor-pointer
              `}
                            whileHover={{ scale: 0.9 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <span className="text-2xl">{topic.icon}</span>
                            <span className="font-medium">{topic.name}</span>
                        </motion.button>
                    ))}
                </nav>

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-sm text-gray-600 text-center">
                        @ Vipin Girjapure 2025
                    </p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
