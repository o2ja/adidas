interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="mx-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
      <span className="text-red-500 shrink-0 mt-0.5">⚠️</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-red-700">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="text-sm text-red-600 underline mt-1 hover:text-red-800"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
