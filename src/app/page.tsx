import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      {/* Hero */}
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent">
          Unscroll
        </h1>
        <p className="text-xl text-stone-400 mb-2">
          Subscribe. Digest. Focus.
        </p>
        <p className="text-stone-500 mb-8">
          No algorithms. No infinite scroll. Just the content you chose to follow.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link
            href="/signup"
            className="px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-medium transition"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="px-6 py-3 bg-stone-800 hover:bg-stone-700 rounded-lg font-medium transition"
          >
            Sign In
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
        <FeatureCard
          title="You Control"
          description="Subscribe to RSS feeds, newsletters, podcasts, and YouTube channels. See only what you follow."
        />
        <FeatureCard
          title="Daily Digest"
          description="No infinite scroll. Get a curated daily digest of your subscriptions. Read and move on."
        />
        <FeatureCard
          title="All Media"
          description="Articles, videos, podcasts — all in one place. No switching between apps."
        />
      </div>

      {/* Anti-feature */}
      <div className="mt-24 text-center text-stone-500 text-sm max-w-xl">
        <p className="mb-2 font-medium text-stone-400">What we don&apos;t do:</p>
        <p>
          No algorithmic recommendations • No infinite scroll • No autoplay • 
          No notifications • No ads • No tracking • No engagement tricks
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-24 text-stone-600 text-sm">
        Built for people who value their attention.
      </footer>
    </main>
  )
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-6 bg-stone-900/50 rounded-xl border border-stone-800">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-stone-400 text-sm">{description}</p>
    </div>
  )
}
