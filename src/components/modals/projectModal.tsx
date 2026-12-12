import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineX, HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";

const projectImages = import.meta.glob<{ default: string }>('../../assets/proyects/*.{webp,png,jpg}', { eager: true });

type ModalProps = {
    isOpen: boolean;
    closeModal: () => void;
    modalIndex: number;
};

// Smart parser for technologies string preserving nested parentheses like Java(SpringBoot, ...)
const parseTechList = (str: string): string[] => {
    if (!str || str.startsWith('projectTechnologies')) return [];
    const result: string[] = [];
    let current = '';
    let depth = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (char === '(') depth++;
        else if (char === ')') depth = Math.max(0, depth - 1);

        if (char === ',' && depth === 0) {
            if (current.trim()) result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    if (current.trim()) result.push(current.trim());
    return result;
};

const arrowClass =
    "absolute top-1/2 -translate-y-1/2 z-20 h-10 w-10 flex items-center justify-center rounded-[2px] bg-[#0B0F17]/90 border border-[color:var(--line)] text-[#F4F1EA] hover:border-[#C9A75D] hover:text-[#C9A75D] transition-colors";

const CustomLeftArrow = ({ onClick }: { onClick?: () => void }) => (
    <button onClick={onClick} type="button" aria-label="Previous" className={`${arrowClass} left-3`}>
        <HiOutlineChevronLeft className="text-lg" />
    </button>
);

const CustomRightArrow = ({ onClick }: { onClick?: () => void }) => (
    <button onClick={onClick} type="button" aria-label="Next" className={`${arrowClass} right-3`}>
        <HiOutlineChevronRight className="text-lg" />
    </button>
);

const ProjectModal: React.FC<ModalProps> = ({ isOpen, closeModal, modalIndex }) => {
    const { t, i18n } = useTranslation();
    const es = i18n.language?.startsWith('es');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const carouselRef = useRef<any>(null);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const responsive = {
        all: { breakpoint: { max: 4000, min: 0 }, items: 1 },
    };

    const getProjectImageUrl = (pathOrName: string) => {
        if (!pathOrName) return '';
        const filename = pathOrName.split('/').pop() || '';
        return projectImages[`../../assets/proyects/${filename}`]?.default || pathOrName;
    };

    const rawImageKeys = [
        t('projectImg' + modalIndex + '1'),
        t('projectImg' + modalIndex + '2'),
        t('projectImg' + modalIndex + '3'),
        t('projectImg' + modalIndex + '4'),
    ];

    const validImages = rawImageKeys
        .filter((img) => img && !img.startsWith('projectImg'))
        .map(getProjectImageUrl)
        .filter((url) => !!url);

    const projectName = t('portfolioName' + modalIndex) || '';
    const enterprise = t('portfolioEnterprise' + modalIndex) || '';
    const year = t('portfolioYears' + modalIndex) || '';
    const detailedDescription = t('projectDescription' + modalIndex) || '';
    const techList = parseTechList(t('projectTechnologies' + modalIndex) || '');

    useEffect(() => {
        if (isOpen) setSelectedImageIndex(0);
    }, [isOpen, modalIndex]);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeModal();
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, closeModal]);

    const handleThumbnailClick = (index: number) => {
        setSelectedImageIndex(index);
        carouselRef.current?.goToSlide(index);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-[#0B0F17]/90"
                        onClick={closeModal}
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-modal-title"
                        initial={{ opacity: 0, y: 16, clipPath: 'inset(0 0 12% 0)' }}
                        animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10 w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#0E1622] border border-[color:var(--line)] rounded-[2px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] text-[#F4F1EA]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header with title block */}
                        <div className="flex items-stretch justify-between border-b border-[color:var(--line)]">
                            <div className="px-5 sm:px-8 py-5 min-w-0">
                                <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                                    {projectName}
                                </h2>
                            </div>
                            <div className="flex">
                                {enterprise && (
                                    <div className="hidden sm:block px-5 py-4 border-l border-[color:var(--line)]">
                                        <span className="label block">{es ? 'Cliente' : 'Client'}</span>
                                        <span className="block text-sm font-semibold mt-1">{enterprise}</span>
                                    </div>
                                )}
                                {year && (
                                    <div className="hidden sm:block px-5 py-4 border-l border-[color:var(--line)]">
                                        <span className="label block">{es ? 'Año' : 'Year'}</span>
                                        <span className="block text-sm font-semibold mt-1 tabular">{year}</span>
                                    </div>
                                )}
                                <button
                                    onClick={closeModal}
                                    aria-label={es ? 'Cerrar' : 'Close'}
                                    className="w-14 sm:w-16 flex items-center justify-center border-l border-[color:var(--line)] text-[#A6B0BC] hover:text-[#C9A75D] bg-transparent rounded-none"
                                >
                                    <HiOutlineX className="text-xl" />
                                </button>
                            </div>
                        </div>

                        <div className="overflow-y-auto flex-1">
                            <div className="sm:hidden flex gap-6 px-5 pt-4">
                                {enterprise && (
                                    <div>
                                        <span className="label block">{es ? 'Cliente' : 'Client'}</span>
                                        <span className="block text-sm font-semibold mt-1">{enterprise}</span>
                                    </div>
                                )}
                                {year && (
                                    <div>
                                        <span className="label block">{es ? 'Año' : 'Year'}</span>
                                        <span className="block text-sm font-semibold mt-1 tabular">{year}</span>
                                    </div>
                                )}
                            </div>

                            {validImages.length > 0 && (
                                <div className="p-3 sm:p-5">
                                    <div className="relative border border-[color:var(--line-soft)] bg-[#0A1019] sheet-grid">
                                        <Carousel
                                            ref={carouselRef}
                                            responsive={responsive}
                                            swipeable
                                            draggable
                                            showDots={false}
                                            infinite={false}
                                            autoPlay={false}
                                            keyBoardControl={false}
                                            customLeftArrow={<CustomLeftArrow />}
                                            customRightArrow={<CustomRightArrow />}
                                            afterChange={(_, state) => {
                                                if (state && typeof state.currentSlide === 'number') {
                                                    setSelectedImageIndex(state.currentSlide);
                                                }
                                            }}
                                            containerClass="w-full"
                                            itemClass="flex items-center justify-center"
                                        >
                                            {validImages.map((src, idx) => (
                                                <div key={idx} className="w-full flex items-center justify-center p-3 sm:p-6">
                                                    <img
                                                        src={src}
                                                        alt={`${projectName} ${idx + 1}`}
                                                        className="max-h-[240px] sm:max-h-[400px] w-auto max-w-full object-contain border border-[color:var(--line-soft)]"
                                                    />
                                                </div>
                                            ))}
                                        </Carousel>
                                    </div>

                                    {validImages.length > 1 && (
                                        <div className="mt-3 flex items-center gap-2 overflow-x-auto">
                                            {validImages.map((src, idx) => {
                                                const isActive = selectedImageIndex === idx;
                                                return (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={() => handleThumbnailClick(idx)}
                                                        aria-label={`${es ? 'Imagen' : 'Image'} ${idx + 1}`}
                                                        aria-current={isActive}
                                                        className={`h-12 w-20 sm:h-14 sm:w-24 shrink-0 overflow-hidden rounded-none p-0 border transition-opacity ${
                                                            isActive ? 'border-[#C9A75D] opacity-100' : 'border-[color:var(--line-soft)] opacity-55 hover:opacity-100'
                                                        }`}
                                                    >
                                                        <img src={src} alt="" className="w-full h-full object-cover" />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 px-5 sm:px-8 pt-3 pb-8">
                                {detailedDescription && (
                                    <div className="md:col-span-8">
                                        <h3 className="label">{es ? 'Descripción y alcance' : 'Overview and scope'}</h3>
                                        <p className="mt-3 text-[15px] sm:text-base text-[#A6B0BC] leading-relaxed max-w-[68ch]">
                                            {detailedDescription}
                                        </p>
                                    </div>
                                )}

                                {techList.length > 0 && (
                                    <div className="md:col-span-4">
                                        <h3 className="label">{es ? 'Tecnologías usadas' : 'Technologies used'}</h3>
                                        <ul className="mt-3 border-t border-[color:var(--line-soft)]">
                                            {techList.map((tech) => (
                                                <li key={tech} className="py-2 border-b border-[color:var(--line-soft)] text-sm text-[#F4F1EA]">
                                                    {tech}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="px-5 sm:px-8 py-4 border-t border-[color:var(--line)] flex items-center justify-between gap-4">
                            <span className="hidden sm:inline text-xs text-[#7C8794]">
                                <kbd className="px-1.5 py-0.5 border border-[color:var(--line)] text-[10px] text-[#A6B0BC]">ESC</kbd>{' '}
                                {es ? 'para cerrar' : 'to close'}
                            </span>
                            <button onClick={closeModal} type="button" className="btn btn-line btn-sm w-full sm:w-auto">
                                {t('closeButton') || (es ? 'Cerrar' : 'Close')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;
