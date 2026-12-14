import Navbar from './components/Navbar';
import Hero from './components/Hero';

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_131516_eca35265-ea66-4fbd-8d52-22aae6e1a503.mp4"
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <Hero />
      </div>
    </div>
  );
}

export default App;
