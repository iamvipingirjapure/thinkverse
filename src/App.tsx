import { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import { topics, questions } from './data/sampleData';
import Pagination from './components/Pagination';
import { usePagination } from './hooks/usePagination';
import QuestionAccordion from './components/QuestionAccordion';
import Header from './components/Header';

interface Topic {
  id: string;
  name: string;
  icon: string;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  id: number;
  topic: string;
  difficulty: Difficulty;
  question: string;
  answer: string;
}

function App() {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  const filteredQuestions = useMemo<Question[]>(() => {
    if (selectedTopic === 'all') return questions;
    return questions.filter((q) => q.topic === selectedTopic);
  }, [selectedTopic, questions]);


  const {
    currentPage,
    totalPages,
    currentItems,
    goToPage,
  } = usePagination<Question>(filteredQuestions, 5);

  const handleTopicSelect = (topicId: string): void => {
    setSelectedTopic(topicId);
  };

  const toggleSidebar = (): void => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = (): void => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="flex">
        <Sidebar
          topics={topics as Topic[]}
          selectedTopic={selectedTopic}
          onTopicSelect={handleTopicSelect}
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
        />

        <main className="flex-1 min-h-screen">
          <Header
            onToggleSidebar={toggleSidebar}
          />

          <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 w-fit sm:w-auto">
              <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <p className="text-sm text-gray-600 font-medium">Total Questions</p>
                <p className="text-lg sm:text-xl font-bold text-gray-800">
                  {filteredQuestions.length}
                </p>
              </div>

              <div className="card p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                <p className="text-sm text-gray-600 font-medium">Current Topic</p>
                <p className="text-lg sm:text-xl font-bold text-gray-800 capitalize">
                  {topics.find((t) => t.id === selectedTopic)?.name || 'All'}
                </p>
              </div>

              <div className="card p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <p className="text-sm text-gray-600 font-medium">Current Page</p>
                <p className="text-lg sm:text-xl font-bold text-gray-800 capitalize">
                  {currentPage} / {totalPages}
                </p>
              </div>
            </div>

            {currentItems.length > 0 ? (
              <div className="space-y-4 animate-fade-in">
                {currentItems.map((question) => (
                  <QuestionAccordion
                    key={question.id}
                    question={question as any}
                  />
                ))}
              </div>
            ) : (
              <div className="card p-12 text-center">
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No questions found
                </h3>
              </div>
            )}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
