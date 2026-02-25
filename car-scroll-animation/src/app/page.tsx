import HeroSection from '@/components/HeroSection';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      {/* Additional content can be added here */}
      <div className="h-screen bg-gradient-to-b from-slate-900 to-black flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Continue Scrolling</h2>
          <p className="text-xl text-gray-300">More content can be added here</p>
        </div>
      </div>
    </div>
  );
}
