import { useTranslation } from 'react-i18next';

export default function Enterprises() {
    const { t, i18n } = useTranslation();
    const es = i18n.language.startsWith('es');
    // Display order (most recent first). Index 6 = AureaLab (Jul 2021 – present).
    const experiences = [0, 6, 1, 2, 3, 4, 5];

    // Career scale for the duration dimension drawn under each period
    const SCALE_START = 2015;
    const SCALE_END = 2026;
    const span = (period: string) => {
        const years = (period.match(/\d{4}/g) || []).map(Number);
        const start = years[0] ?? SCALE_START;
        const ongoing = /actualidad|present/i.test(period);
        const end = ongoing ? SCALE_END : (years[1] ?? start);
        const total = SCALE_END - SCALE_START + 1;
        return {
            left: ((start - SCALE_START) / total) * 100,
            width: (Math.max(end - start + 1, 1) / total) * 100,
        };
    };

    return (
        <section id="experience" className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-10 bg-[#0A1019] border-y border-[color:var(--line-soft)]">
            <div className="max-w-7xl mx-auto">
                <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 md:mb-16">
                    <h2 className="sheet-title lg:col-span-7">
                        {es ? 'Trayectoria y liderazgo técnico' : 'Career and technical leadership'}
                    </h2>
                    <p className="lg:col-span-5 lg:pt-3 text-base text-[#A6B0BC] leading-relaxed">
                        {t('experienceResume')}
                    </p>
                </header>

                <ol className="relative">
                    {experiences.map((index) => {
                        const title = t('experienceTitle' + index);
                        const company = t('experienceSubTitle' + index);
                        const period = t('experienceYear' + index);
                        const description = t('experienceDescription' + index);
                        const technologies = t('experienceTechnologies' + index);
                        const techTags = technologies ? technologies.split(',').map((tag) => tag.trim()).filter(Boolean) : [];

                        return (
                            <li
                                key={index}
                                className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-4 py-9 md:py-11 border-t border-[color:var(--line)] last:border-b"
                            >
                                {/* Period and company, like a title-block column */}
                                <div className="md:col-span-4 lg:col-span-3">
                                    <p className="label">{es ? 'Periodo' : 'Period'}</p>
                                    <p className="mt-1.5 text-lg font-bold text-[#F4F1EA] tabular">{period}</p>
                                    <div className="mt-3 max-w-[16rem]" aria-hidden>
                                        <div className="relative h-3">
                                            <span className="absolute left-0 right-0 top-1/2 h-px bg-[color:var(--line-soft)]" />
                                            <span
                                                className="absolute top-0 h-3 border-x border-[#C9A75D]"
                                                style={{ left: `${span(period).left}%`, width: `${span(period).width}%` }}
                                            >
                                                <span className="absolute left-0 right-0 top-1/2 h-px bg-[#C9A75D]" />
                                            </span>
                                        </div>
                                        <div className="mt-1 flex justify-between text-[10px] text-[#7C8794] tabular">
                                            <span>{SCALE_START}</span>
                                            <span>{SCALE_END}</span>
                                        </div>
                                    </div>
                                    <p className="mt-4 label">{es ? 'Empresa' : 'Company'}</p>
                                    <p className="mt-1.5 text-base font-semibold text-[#2DD4BF] leading-snug">{company}</p>
                                </div>

                                <div className="md:col-span-8 lg:col-span-9">
                                    <h3 className="text-xl sm:text-2xl font-bold text-[#F4F1EA] tracking-tight leading-snug">{title}</h3>

                                    <ul className="mt-5 space-y-3 max-w-[72ch]">
                                        {description.split('\n').filter(Boolean).map((line, i) => (
                                            <li key={i} className="grid grid-cols-[1rem_1fr] gap-3 text-[15px] sm:text-base text-[#A6B0BC] leading-relaxed">
                                                <span aria-hidden className="mt-[0.8em] h-px w-full bg-[#C9A75D]" />
                                                <span>{line}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {techTags.length > 0 && (
                                        <ul className="mt-6 flex flex-wrap gap-2" aria-label={es ? 'Tecnologías' : 'Technologies'}>
                                            {techTags.map((tech) => (
                                                <li key={tech} className="tag">{tech}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
