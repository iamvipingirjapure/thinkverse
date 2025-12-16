type PageItem = number | "...";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const getPageNumbers = (): PageItem[] => {
    if (totalPages <= 1) return [];

    const range = 1;

    const pages: PageItem[] = [
      1,

      ...(currentPage > range + 2 ? (["..."] as const) : []),

      ...Array.from(
        { length: range * 2 + 1 },
        (_, i) => currentPage - range + i
      ).filter((page): page is number => page > 1 && page < totalPages),

      ...(currentPage < totalPages - (range + 1) ? (["..."] as const) : []),

      totalPages,
    ];

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-8 animate-fade-in">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`
          px-4 py-2 rounded-lg font-medium transition-all duration-200
          ${
            currentPage === 1
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-white text-primary-600 hover:bg-primary-50 hover:scale-105 shadow-md hover:shadow-lg"
          }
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
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <div className="flex items-center gap-2">
        {getPageNumbers().map((page, index) =>
          page === "..." ? (
            <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-400">
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`
                min-w-[40px] h-10 rounded-lg font-semibold transition-all duration-200 cursor-pointer
                ${
                  currentPage === page
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 shadow-lg scale-110 text-purple-500"
                    : "bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 hover:scale-105 shadow-md hover:shadow-lg"
                }
              `}
            >
              {page}
            </button>
          )
        )}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`
          px-4 py-2 rounded-lg font-medium transition-all duration-200
          ${
            currentPage === totalPages
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-white text-primary-600 hover:bg-primary-50 hover:scale-105 shadow-md hover:shadow-lg"
          }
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
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      <div className="hidden sm:block ml-4 px-4 py-2 bg-white rounded-lg shadow-md">
        <span className="text-sm font-medium text-gray-600">
          Page <span className="text-primary-100 font-bold">{currentPage}</span>{" "}
          of <span className="text-gray-800 font-bold">{totalPages}</span>
        </span>
      </div>
    </div>
  );
};

export default Pagination;
