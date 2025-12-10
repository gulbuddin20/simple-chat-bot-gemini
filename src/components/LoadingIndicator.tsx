export function LoadingIndicator() {
  return (
    <div
      className="flex justify-center px-4 sm:px-6 mb-3"
      data-testid="loading-indicator"
    >
      <div className="w-full max-w-[800px] flex justify-start">
        <div className="flex gap-5">
          <div className="shrink-0 mt-1">
            <svg
              className="w-7 h-7"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 4L14.1213 9.87868L20 12L14.1213 14.1213L12 20L9.87868 14.1213L4 12L9.87868 9.87868L12 4Z"
                fill="url(#paint0_linear_loading)"
                stroke="none"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_loading"
                  x1="12"
                  y1="4"
                  x2="12"
                  y2="20"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#4285F4" />
                  <stop
                    offset="0.5"
                    stopColor="#9B72CB"
                  />
                  <stop
                    offset="1"
                    stopColor="#D96570"
                  />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Loading dots */}
          <div className="flex space-x-1.5 pt-2">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
}
