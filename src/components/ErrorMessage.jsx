export default function ErrorMessage({ message, onRetry, retryLabel = 'Try again' }) {
  if (!message) return null
  return (
    <div
      className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
      role="alert"
    >
      <p>{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 font-medium text-red-900 underline hover:no-underline"
        >
          {retryLabel}
        </button>
      ) : null}
    </div>
  )
}
