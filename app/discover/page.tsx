export const metadata = {
  title: "Discover — Mumbai Tech Community",
  description: "Discover tech events, calendars, and communities across Mumbai.",
};

export default function DiscoverPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <main className="flex-1">
        <div className="flex flex-col gap-12 px-4 pt-32 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1000px] text-center py-24">
            <div className="inline-flex items-center border border-gray-200 bg-white px-3 py-1 text-xs font-semibold rounded-full text-gray-500 mb-6 shadow-sm">
              Discover
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-black mb-4">
              DISCOVER
            </h1>
            <p className="text-gray-500 text-base sm:text-lg max-w-md mx-auto">
              Nothing to discover here yet. Check back soon for upcoming calendars, tech spaces, and communities.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
