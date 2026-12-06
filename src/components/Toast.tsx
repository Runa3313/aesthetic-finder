export function Toast({ message }: { message: string | null }) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      {message && (
        <div key={message} className="animate-rise rounded-full bg-ink px-5 py-3 text-sm text-paper shadow-lift">
          {message}
        </div>
      )}
    </div>
  )
}
