import { useState } from 'react';


export interface Question {
    id: number;
    topic: string;
    difficulty: 'easy' | 'medium' | 'hard' | string;
    question: string | any;
    answer: string;
}

interface QuestionAccordionProps {
    question: Question;
}


const QuestionAccordion: React.FC<QuestionAccordionProps> = ({ question }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const getDifficultyColor = (difficulty: Question['difficulty']): string => {
        switch (difficulty.toLowerCase()) {
            case 'easy':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'medium':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'hard':
                return 'bg-red-100 text-red-700 border-red-200';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="card overflow-hidden">
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className="w-full sm:p-5 p-2 text-left hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="text-sm font-semibold text-gray-500">
                                Q{question.id}
                            </span>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold border ${getDifficultyColor(
                                    question.difficulty
                                )}`}
                            >
                                {question.difficulty}
                            </span>

                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 text-primary-700 border border-primary-200">
                                {question.topic}
                            </span>
                        </div>

                        <h3 className="md:text-lg text-sm max-w-100 sm:max-w-none font-semibold text-gray-800 leading-relaxed">
                            {question.question}
                        </h3>
                    </div>

                    <div
                        className={`
              flex-shrink-0 w-8 h-8 flex items-center justify-center
              rounded-full bg-primary-100 text-primary-600
              transition-transform duration-300
              ${isOpen ? 'rotate-180' : ''}
            `}
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>
                    </div>
                </div>
            </button>

            <div
                className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}
        `}
            >
                <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-gradient-to-br from-gray-50 to-white">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">💡</span>
                        <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                            Answer
                        </h4>
                    </div>

                    <div className="prose prose-sm max-w-none">
                        <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                            {question.answer}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuestionAccordion;
