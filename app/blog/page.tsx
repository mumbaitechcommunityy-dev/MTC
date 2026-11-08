import Link from "next/link";
import { ArrowLeft, BookOpen, Sparkles, ArrowRight, Calendar, User } from "lucide-react";

export const metadata = {
  title: "Community Blog — Mumbai Tech Community",
  description: "Stories, tutorials, and project writeups from developers and founders across Mumbai.",
};

const SAMPLE_POSTS = [
  {
    slug: "building-mumbais-ai-ecosystem",
    title: "How Mumbai's Builders are Deploying Local LLMs in Production",
    category: "AI & Engineering",
    readTime: "6 min read",
    author: "Satyam Pandey",
    date: "October 2026",
    excerpt: "Insights from our recent AI builders meetup at WeWork BKC, examining offline inference, local RAG architectures, and startup implementations in India.",
  },
  {
    slug: "from-fresher-to-series-b-engineer",
    title: "Navigating Mumbai's Tech Job Market in 2026: A Practical Guide",
    category: "Careers",
    readTime: "8 min read",
    author: "Vaibhav Dubey",
    date: "September 2026",
    excerpt: "A roadmap for college graduates and junior engineers transitioning into high-growth Indian startups without traditional campus placements.",
  },
  {
    slug: "open-source-contributor-playbook",
    title: "Making Your First High-Impact Open Source Contribution",
    category: "Open Source",
    readTime: "5 min read",
    author: "Suraj Sah",
    date: "September 2026",
    excerpt: "Step-by-step guidance on reading production repositories, communicating on GitHub issues, and landing merged PRs with confidence.",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>

        {/* Header */}
        <div className="animate-fade-up mb-12">
          <div className="inline-flex items-center gap-2 border border-gray-200 bg-white px-3 py-1 text-xs font-semibold rounded-full text-gray-700 mb-6 shadow-sm">
            <BookOpen size={14} /> The MTC Publication
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-4">
            COMMUNITY BLOG
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl">
            Articles, tutorials, event recaps, and lessons learned from Mumbai&apos;s fastest-growing developer community.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {SAMPLE_POSTS.map((post) => (
            <div
              key={post.slug}
              className="bg-white rounded-3xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                  <span className="text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-3 leading-tight">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-medium">
                <span className="flex items-center gap-1.5 text-gray-600">
                  <User size={13} /> {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} /> {post.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Contributor Callout */}
        <div className="bg-black text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
              <Sparkles size={14} className="text-yellow-400" /> Share Your Knowledge
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2">
              Want to write for Mumbai Tech Community?
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We publish technical deep-dives, hackathon post-mortems, and engineering architecture teardowns from our members.
            </p>
          </div>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 rounded-full font-bold text-black bg-white hover:bg-gray-100 transition-all hover:-translate-y-0.5 shadow-md text-sm shrink-0"
          >
            Submit an Article <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

