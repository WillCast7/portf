import { useState } from "react";
import { useTranslation } from "react-i18next";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Modal from "../modals/projectModal";
import { HiOutlineArrowRight, HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";

const arrowClass =
    "absolute top-[38%] -translate-y-1/2 z-20 h-11 w-11 flex items-center justify-center rounded-[2px] bg-[#0B0F17]/95 border border-[color:var(--gold-line)] text-[#C9A75D] hover:bg-[#C9A75D] hover:text-[#0B0F17] transition-colors";

const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
    <button type="button" onClick={onClick} aria-label="Previous" className={`${arrowClass} left-0`}>
        <HiOutlineChevronLeft className="text-lg" />
    </button>
);

const NextArrow = ({ onClick }: { onClick?: () => void }) => (
    <button type="button" onClick={onClick} aria-label="Next" className={`${arrowClass} right-0`}>
        <HiOutlineChevronRight className="text-lg" />
    </button>
);

const projectThumbnails = import.meta.glob<{ default: string }>('../../assets/proyects/*.{webp,png,jpg}', { eager: true });

export default function Proyects() {
    const { t, i18n } = useTranslation();
    const es = i18n.language.startsWith('es');

    const projectIndices = [0, 1, 2, 3, 4, 5, 6, 7];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalIndex, setModalIndex] = useState(0);

    const getThumbnailUrl = (index: number) => {
        const raw = t('projectImg' + index + '1');
        const filename = raw ? raw.split('/').pop() : '';
        return projectThumbnails[`../../assets/proyects/${filename}`]?.default || '';
    };

    const responsive = {
        desktop: { breakpoint: { max: 4000, min: 1024 }, items: 3 },
        laptop: { breakpoint: { max: 1024, min: 900 }, items: 2 },
        tablet: { breakpoint: { max: 900, min: 640 }, items: 2 },
        mobile: { breakpoint: { max: 640, min: 0 }, items: 1, partialVisibilityGutter: 32 },
    };

    const openModal = (index: number) => {
        setModalIndex(index);
        setIsModalOpen(true);
    };

    return (
        <section id="projects" className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-10 bg-[#0B0F17]">
            <div className="max-w-7xl mx-auto">
                <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 md:mb-14">
                    <h2 className="sheet-title lg:col-span-7">
                        {es ? 'Proyectos y casos de producto' : 'Projects and product case studies'}
                    </h2>
                    <p className="lg:col-span-5 lg:pt-3 text-base text-[#A6B0BC] leading-relaxed">
                        {t('portfolioDescription')}
                    </p>
                </header>

                <Carousel
                    swipeable
                    draggable={false}
                    showDots
                    responsive={responsive}
                    infinite={false}
                    autoPlay={false}
                    keyBoardControl
                    customLeftArrow={<PrevArrow />}
                    customRightArrow={<NextArrow />}
                    customTransition="transform .5s cubic-bezier(0.16, 1, 0.3, 1)"
                    transitionDuration={500}
                    containerClass="pb-14 -mx-2.5"
                    itemClass="px-2.5 py-2"
                >
                    {projectIndices.map((index) => {
                        const name = t('portfolioName' + index);
                        const enterprise = t('portfolioEnterprise' + index);
                        const year = t('portfolioYears' + index);
                        const description = t('portfolioDescription' + index);
                        const thumbnail = getThumbnailUrl(index);
                        const techSummary = t('projectTechnologies' + index);
                        const primaryTechs = techSummary ? techSummary.split(',').slice(0, 3).map((s) => s.trim().replace(/\(.*$/, '')) : [];

                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => openModal(index)}
                                className="panel panel-interactive group w-full h-full text-left flex flex-col"
                            >
                                <span className="block p-3 pb-0">
                                    <span className="block relative aspect-[16/10] overflow-hidden border border-[color:var(--line-soft)] bg-[#0A1019]">
                                        {thumbnail && (
                                            <img
                                                src={thumbnail}
                                                alt={name}
                                                className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                                                loading="lazy"
                                            />
                                        )}
                                    </span>
                                </span>

                                {/* Title block */}
                                <span className="grid grid-cols-[1fr_auto] mx-3 mt-3 border-t border-l border-[color:var(--line-soft)]">
                                    <span className="px-3 py-2 border-r border-b border-[color:var(--line-soft)] min-w-0">
                                        <span className="label block">{es ? 'Cliente' : 'Client'}</span>
                                        <span className="block text-xs font-semibold text-[#F4F1EA] truncate mt-0.5">{enterprise}</span>
                                    </span>
                                    <span className="px-3 py-2 border-r border-b border-[color:var(--line-soft)]">
                                        <span className="label block">{es ? 'Año' : 'Year'}</span>
                                        <span className="block text-xs font-semibold text-[#F4F1EA] tabular mt-0.5">{year}</span>
                                    </span>
                                </span>

                                <span className="flex flex-col flex-1 px-5 pt-5 pb-5">
                                    <span className="text-xl font-extrabold text-[#F4F1EA] tracking-tight">{name}</span>
                                    <span className="mt-2 text-sm text-[#A6B0BC] leading-relaxed line-clamp-2">{description}</span>
                                    <span className="mt-4 text-xs text-[#7C8794] truncate">{primaryTechs.join(' · ')}</span>
                                    <span className="mt-5 pt-4 border-t border-[color:var(--line-soft)] inline-flex items-center gap-2 text-sm font-semibold text-[#C9A75D] group-hover:text-[#E2C88A]">
                                        {es ? 'Ver detalle' : 'View details'}
                                        <HiOutlineArrowRight className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </Carousel>
            </div>

            <Modal isOpen={isModalOpen} closeModal={() => setIsModalOpen(false)} modalIndex={modalIndex} />
        </section>
    );
}
