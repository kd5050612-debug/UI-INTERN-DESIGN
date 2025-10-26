"use client";

import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight, HelpCircle } from "lucide-react";
import Image from "next/image";

const defaultImages = [
  "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=300&fit=crop",
];

export default function GalleryWidget() {
  const [images, setImages] = useState(defaultImages);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleAddImage = () => {
    const randomId = Math.floor(Math.random() * 1000);
    const newImage = `https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=300&fit=crop&sig=${randomId}`;
    setImages([...images, newImage]);
  };

  const visibleImages = [
    images[currentIndex],
    images[(currentIndex + 1) % images.length],
    images[(currentIndex + 2) % images.length],
  ];

  return (
    <Card className="bg-[#363C43] rounded-3xl shadow-xl p-6 relative">
      <HelpCircle className="absolute top-6 left-6 w-6 h-6 text-gray-500" />
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4 flex-1">
          <div className="bg-[#171717] rounded-2xl px-6 py-3">
            <h2 className="text-white text-lg font-semibold">Gallery</h2>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Button
            onClick={handleAddImage}
            className="bg-white/10 hover:bg-white/20 text-white rounded-full px-6 py-2 text-sm font-medium shadow-[0_4px_20px_0_rgba(0,0,0,0.5),inset_0_5px_30px_0_rgba(255,255,255,0.2)] transition-all"
          >
            + ADD IMAGE
          </Button>
          
          <div className="flex gap-2">
            <Button
              onClick={handlePrevious}
              variant="ghost"
              size="icon"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-[#303439] to-[#161718] hover:from-[#3a3f44] hover:to-[#1a1d1f] shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_4px_5px_10px_rgba(255,255,255,0.05)] transition-all"
            >
              <ChevronLeft className="w-6 h-6 text-gray-400" />
            </Button>
            <Button
              onClick={handleNext}
              variant="ghost"
              size="icon"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-[#303439] to-[#161718] hover:from-[#3a3f44] hover:to-[#1a1d1f] shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_4px_5px_10px_rgba(255,255,255,0.05)] transition-all"
            >
              <ChevronRight className="w-6 h-6 text-gray-400" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex gap-4 overflow-hidden">
        {visibleImages.map((src, idx) => (
          <div
            key={idx}
            className="relative w-[190px] h-[180px] rounded-3xl overflow-hidden flex-shrink-0 transition-transform hover:scale-105 grayscale hover:grayscale-0"
          >
            <Image
              src={src}
              alt={`Gallery image ${idx + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
