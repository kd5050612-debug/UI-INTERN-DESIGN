"use client";

import { useState } from "react";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { HelpCircle } from "lucide-react";

export default function TabsWidget() {
  return (
    <Card className="bg-[#363C43] rounded-3xl shadow-xl p-6 relative">
      <HelpCircle className="absolute top-6 left-6 w-6 h-6 text-gray-500" />
      
      <Tabs defaultValue="about" className="w-full">
        <TabsList className="w-full bg-[#171717] rounded-3xl p-1 h-auto mb-6">
          <TabsTrigger 
            value="about" 
            className="flex-1 rounded-2xl data-[state=active]:bg-[#28292F] data-[state=active]:text-white text-gray-400 py-3 px-6 text-base font-medium transition-all"
          >
            About Me
          </TabsTrigger>
          <TabsTrigger 
            value="experiences"
            className="flex-1 rounded-2xl data-[state=active]:bg-[#28292F] data-[state=active]:text-white text-gray-400 py-3 px-6 text-base font-medium transition-all"
          >
            Experiences
          </TabsTrigger>
          <TabsTrigger 
            value="recommended"
            className="flex-1 rounded-2xl data-[state=active]:bg-[#28292F] data-[state=active]:text-white text-gray-400 py-3 px-6 text-base font-medium transition-all"
          >
            Recommended
          </TabsTrigger>
        </TabsList>

        <div className="overflow-y-auto max-h-64 pr-2 custom-scrollbar">
          <TabsContent value="about" className="mt-0">
            <div className="text-gray-400 space-y-4 text-base leading-relaxed">
              <p>
                Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.
              </p>
              <p>
                I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...
              </p>
            </div>
          </TabsContent>

          <TabsContent value="experiences" className="mt-0">
            <div className="text-gray-400 space-y-4 text-base leading-relaxed">
              <p>
                I have over 8 years of experience in sales and customer relations. Started my career at a small startup and worked my way up to enterprise sales at Salesforce.
              </p>
              <p>
                Throughout my career, I've helped over 200 companies streamline their sales processes and achieve their revenue goals. I specialize in CRM implementation and sales automation.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="recommended" className="mt-0">
            <div className="text-gray-400 space-y-4 text-base leading-relaxed">
              <p>
                Based on your business needs, I'd recommend starting with our Professional plan. It includes all the essential features for a growing team.
              </p>
              <p>
                I also suggest scheduling a demo to see how our automation tools can save your team 10+ hours per week on manual data entry and follow-ups.
              </p>
            </div>
          </TabsContent>
        </div>
      </Tabs>

      <div className="absolute bottom-4 left-0 right-0 h-12 bg-gradient-to-t from-[#363C43] to-transparent pointer-events-none" />
    </Card>
  );
}
