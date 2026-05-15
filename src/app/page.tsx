"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black text-white">
      
      <h1 className="text-5xl font-bold tracking-wide">
        ⚔️ AI DUNGEON
      </h1>

      <p className="text-gray-400 mt-3">
        Every choice rewrites your destiny
      </p>

      <button
        onClick={() => router.push("/game")}
        className="mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-lg"
      >
        Start Adventure
      </button>
    </div>
  );
}