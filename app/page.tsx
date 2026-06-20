
import ResumeForm from "@/components/ResumeForm";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-violet-50 via-white to-pink-50">
      
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-purple-200/40 blur-3xl" />
      <div className="absolute bottom-40 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="absolute bottom-0 right-20 h-80 w-80 rounded-full bg-pink-200/30 blur-3xl" />

      <div className="relative z-10">
        <Navbar />

        <div className="max-w-6xl mx-auto">
          <Hero />

          <section className="py-24">
            <ResumeForm />
          </section>
        </div>
      </div>
    </main>
  );
}