"use client";
import {useRouter} from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="text-white text-center space-y-6">
      <h1 className="text-6xl font-extrabold tracking-widest">CRYPTONITE</h1>

      <p className="max-w-md mx-auto text-gray-300">
        Seamless digital borrowing with AI-driven chatbot. Effortless and fast.
      </p>

      <div className="flex justify-center gap-6 mt-10">
        <button
          onClick={() => router.push("/login")}
          className="bg-white/20 backdrop-blur-sm px-8 py-3 rounded-full border border-white hover:bg-white/40 transition"
        >
          LOGIN
        </button>
      </div>
    </div>
  );
}
