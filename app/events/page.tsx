export const metadata = {
  title: "Events — Mumbai Tech Community",
  description: "Upcoming and past developer events, meetups, and hackathons in Mumbai.",
};

export default function EventsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <main className="flex-1">
        <div className="flex flex-col gap-12 px-4 pt-32 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1000px] text-center py-24">
            <div className="inline-flex items-center border border-gray-200 bg-white px-3 py-1 text-xs font-semibold rounded-full text-gray-500 mb-6 shadow-sm">
              Events
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-black mb-4">
              EVENTS
            </h1>
            <p className="text-gray-500 text-base sm:text-lg max-w-md mx-auto">
              No events scheduled right now. Stay tuned or join our community to get notified when new events are announced.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
