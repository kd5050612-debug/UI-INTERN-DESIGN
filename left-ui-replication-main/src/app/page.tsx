"use client";

import TabsWidget from "@/components/TabsWidget";
import GalleryWidget from "@/components/GalleryWidget";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e2329] to-[#262d35] flex items-center justify-center p-8">
      <div className="w-full max-w-2xl space-y-6">
        <TabsWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}