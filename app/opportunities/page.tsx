export const metadata = {
  title: "Opportunities — Mumbai Tech Community",
  description: "Browse hackathons, internships, and tech jobs curated for Mumbai's developer community.",
};

export default function OpportunitiesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50/50">
      <main className="flex-1">
        <div className="flex flex-col gap-12 px-4 pt-32 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl text-center py-24">
            <div className="inline-flex items-center border border-gray-200 bg-white px-3 py-1 text-xs font-semibold rounded-full text-gray-500 mb-6 shadow-sm">
              Opportunities
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-black mb-4">
              OPPORTUNITIES
            </h1>
            <p className="text-gray-500 text-base sm:text-lg max-w-md mx-auto">
              No opportunities posted at the moment. Check back soon or submit an opportunity to share with the community.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
