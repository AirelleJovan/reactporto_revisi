import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Award, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Tilt from '../ui/Tilt';
import { certificatesData } from '../../data/certificates';

export const Certificates = () => {
  const { t } = useTranslation();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedImg, setSelectedImg] = useState(null);

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <section className="py-12 bg-brand-border/5 border-y border-brand-border/40 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-brand-text"
          >
            {t('certificates.title')}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="h-1 w-12 bg-brand-accent mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-muted text-sm sm:text-base"
          >
            {t('certificates.subtitle')}
          </motion.p>
        </div>

        {/* Carousel & Controls container */}
        <div className="relative">
          {/* Embla Viewport */}
          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex gap-6">
              {certificatesData.map((cert) => (
                <div key={cert.id} className="flex-none w-full sm:w-[50%] md:w-[33.333%] min-w-0">
                  <Tilt className="h-full flex flex-col">
                    <Card className="h-full flex flex-col justify-between border-brand-border bg-brand-card/30 backdrop-blur-md p-0 overflow-hidden relative group w-full">
                    {/* Image visual wrapper */}
                    <div className="relative h-44 overflow-hidden bg-brand-border/20 border-b border-brand-border/30">
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Zoom action overlay */}
                      <div className="absolute inset-0 bg-brand-bg/60 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => setSelectedImg({ url: cert.imageUrl, name: cert.title, roleDescKey: cert.roleDescKey })}
                          className="p-3 rounded-full border border-brand-border bg-brand-card text-brand-accent hover:text-brand-text hover:scale-110 transition-all cursor-pointer shadow-lg"
                        >
                          <ZoomIn className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    </div>

                    {/* Meta info details */}
                    <div className="p-5 text-left space-y-4">
                      <div className="space-y-1">
                        <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-brand-accent bg-brand-accent/10 border border-brand-accent/15 px-2.5 py-0.5 rounded-md">
                          {t(cert.tagKey)}
                        </span>
                        <h3 className="text-sm font-bold font-display text-brand-text tracking-tight pt-1 leading-snug line-clamp-2">
                          {cert.title}
                        </h3>
                        <p className="text-xs text-brand-muted font-medium pt-0.5">
                          {cert.provider}
                        </p>
                      </div>

                      {/* Date footer */}
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-brand-muted pt-2 border-t border-brand-border/20">
                        <Calendar className="h-3.5 w-3.5 text-brand-accent/80" />
                        <span>{cert.date}</span>
                      </div>
                    </div>
                  </Card>
                </Tilt>
              </div>
              ))}
            </div>
          </div>

          {/* Slider Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              onClick={scrollPrev}
              className="p-2.5 rounded-xl border border-brand-border hover:border-brand-hover-border bg-brand-card hover:text-brand-text transition-colors cursor-pointer select-none"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={scrollNext}
              className="p-2.5 rounded-xl border border-brand-border hover:border-brand-hover-border bg-brand-card hover:text-brand-text transition-colors cursor-pointer select-none"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Lightbox Preview Modal overlay */}
        <AnimatePresence>
          {selectedImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="relative max-w-4xl w-full bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImg(null)}
                  className="absolute top-4 right-4 z-10 p-2.5 rounded-xl bg-neutral-950/60 hover:bg-neutral-950 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Modal Content */}
                <div className="flex flex-col">
                  <div className="relative aspect-video max-h-[70vh]">
                    <img
                      src={selectedImg.url}
                      alt={selectedImg.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="px-6 py-4 bg-neutral-950 border-t border-neutral-800 text-left space-y-3">
                    <div>
                      <p className="text-xs font-bold text-brand-accent uppercase tracking-wider">Credential Showcase</p>
                      <p className="text-sm font-semibold text-neutral-200 mt-1">{selectedImg.name}</p>
                    </div>
                    {selectedImg.roleDescKey && (
                      <div className="pt-3 border-t border-neutral-800/80">
                        <p className="text-[10px] font-bold text-brand-accent uppercase tracking-wider">Competency & Role</p>
                        <p className="text-xs text-neutral-400 mt-1 leading-relaxed whitespace-pre-line">
                          {t(selectedImg.roleDescKey)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Certificates;
