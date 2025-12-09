"use client";
import React from "react";
import { motion } from "framer-motion";

import { Rocket, Calendar } from "lucide-react";
import { CardContent } from "@/components/ui/card";

import {
  FadeInChild,
  RevealSection,
  StaggerChildren,
  WaveBackground,
  WaveDecoration,
} from "@/lib/Animation";

import { experiences } from "@/constants/data";

const AboutSection = () => {
  return (
    <RevealSection className=" bg-black py-20 px-6  relative">
      <StaggerChildren>
        <WaveDecoration />
        <div className="max-w-7xl mx-auto mb-7">
          {/* Hero About Section */}
          <FadeInChild>
            <div className="flex flex-col gap-6 mb-20 p-4">
              {/* Title */}
              <motion.h2
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-indigo-500 to-pink-500 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                About Me
              </motion.h2>

              {/* Paragraph */}
              <motion.p
                className="text-xl text-gray-300 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
              >
                I'm a passionate developer who loves creating{" "}
                <span className="text-purple-400 font-semibold">
                  seamless digital experiences
                </span>
                . With a keen eye for detail and a love for{" "}
                <span className="text-purple-400 font-semibold">
                  clean, maintainable code
                </span>
                , I transform complex challenges into elegant solutions.
              </motion.p>

              {/* Fun Fact */}
              <motion.p
                className="text-gray-400 italic text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                viewport={{ once: true }}
              >
                “Turning complex problems into elegant, user-friendly
                solutions.”
              </motion.p>
            </div>
          </FadeInChild>
        </div>
      </StaggerChildren>
    </RevealSection>
  );
};
export default AboutSection;
