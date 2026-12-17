import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolioData } from '../hooks/usePortfolioData';

// Highlights mark their lead phrase with **bold**, like the CV
const renderBold = (text) =>
  text.split('**').map((part, i) =>
    i % 2 ? <strong key={i} className="text-white font-semibold">{part}</strong> : part
  );

const ExperienceCard = ({ item }) => (
  <motion.div 
    className="flex flex-col gap-4 py-8 first:pt-0 group mb-8"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    {/* Company Name (Orange) */}
    <h3 className="text-[#FF6B00] text-[clamp(24px,5vw,32px)] font-bold font-sans leading-tight">
        {item.company}
    </h3>

    {/* Role, Stack & Highlights */}
    <div className="text-[#999999] text-[18px] leading-relaxed max-w-[800px]">
        <strong className="text-white block mb-1">{item.role}</strong>
        {item.stack && (
          <span className="block text-[#666666] text-[15px] italic mb-3">{item.stack}</span>
        )}
        {item.highlights ? (
          <ul className="list-disc pl-5 flex flex-col gap-2 text-[16px] marker:text-[#FF6B00]">
            {item.highlights.map((point, i) => (
              <li key={i}>{renderBold(point)}</li>
            ))}
          </ul>
        ) : (
          item.description
        )}
    </div>

    {/* Date */}
    <span className="text-[#666666] font-mono text-sm tracking-widest uppercase">
        {item.period}
    </span>
  </motion.div>
);

const Experience = () => {
  const { data, loading } = usePortfolioData();
  const experienceData = data.experience || [];
  const [visibleCount, setVisibleCount] = useState(2);
  const displayedExperience = experienceData.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(experienceData.length);
  };

  if (loading) return <div className="text-white text-center py-20">Loading Experience...</div>;

  return (
    <section className="w-full flex flex-col items-center md:items-start py-10 md:py-20 px-0 relative z-10" id="experience" aria-labelledby="experience-heading">
      {/* Title */}
      <motion.h2
        id="experience-heading"
        className="text-white text-[clamp(50px,8vw,100px)] font-[900] leading-[0.9] -tracking-[0.04em] uppercase font-sans mb-10 md:mb-20 text-center md:text-left"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="sr-only">5 Years of Experience</span>
        <span className="block text-white" aria-hidden="true">5 YEARS OF</span>
        <span className="block text-[#333333]" aria-hidden="true">EXPERIENCE</span>
      </motion.h2>

      {/* List */}
      <div className="w-full flex flex-col">
        {displayedExperience.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>

      {/* Load More Button */}
      {visibleCount < experienceData.length && (
       <div className="w-full flex justify-center mt-8">
            <button 
              onClick={handleLoadMore}
              className="bg-[#FF6B00] hover:bg-[#e65e00] text-white font-bold py-3 px-8 rounded-[12px] transition-colors cursor-pointer"
            >
                Load More
            </button>
       </div>
      )}
    </section>
  );
};

export default Experience;
