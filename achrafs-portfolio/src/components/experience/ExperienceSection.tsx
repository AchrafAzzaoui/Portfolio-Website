import ExperienceItem from "./ExperienceItem";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { experiences } from "../../data/experiences";
import { useState } from "react";

const ITEMS_PER_PAGE = 2;

export default function ExperienceSection() {
  const offset = useReducedMotion() ? 0 : 20;
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(experiences.length / ITEMS_PER_PAGE);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };
  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const currentExperiences = experiences.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE
  );

  return (
    <div className="flex flex-col gap-4 md:gap-6 align-middle" id="experience">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: offset }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -offset }}
          transition={{ duration: 0.3 }}
          className="space-y-8"
        >
          <h2 className="text-section font-semibold text-center mb-8">
            Experience
          </h2>
          <div className="w-full flex flex-col md:flex-row gap-4 md:gap-6">
            {currentExperiences?.map((experience) => (
              <ExperienceItem key={experience.id} experience={experience} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4">
        <button
          onClick={prevPage}
          className="pager-btn"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-6 h-6 text-fg-secondary" />
        </button>

        <div className="flex flex-wrap justify-center">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx)}
              className="grid size-target place-items-center rounded"
              aria-label={`Go to page ${idx + 1}`}
              aria-current={currentPage === idx ? "page" : undefined}
            >
              <span
                className={`size-3 rounded-full border transition-colors ${
                  currentPage === idx ? "border-accent bg-accent" : "border-control"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          onClick={nextPage}
          className="pager-btn"
          aria-label="Next page"
        >
          <ChevronRight className="w-6 h-6 text-fg-secondary" />
        </button>
      </div>
    </div>
  );
}
