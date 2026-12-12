import { useTranslation } from "react-i18next";
import { HiBookOpen } from "react-icons/hi";

export default function Skills() {
    const { t, i18n } = useTranslation();
    const es = i18n.language.startsWith('es');

    const skillIndices = [0, 1, 2, 3, 4];

    return (
        <section id="skills" className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-10 bg-[#0A1019] border-y border-[color:var(--line-soft)]">
            <div className="max-w-7xl mx-auto">
                <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 md:mb-14">
                    <h2 className="sheet-title lg:col-span-6">
                        {es ? 'Liderazgo, prácticas y habilidades clave' : 'Leadership, practices and key skills'}
                    </h2>
                    <p className="lg:col-span-6 lg:pt-3 text-base text-[#A6B0BC] leading-relaxed">
                        {t('skillsDescription')}
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                    {skillIndices.map((index) => (
                        <button
                            key={index}
                            type="button"
                            className={`panel panel-interactive text-left p-6 sm:p-7 flex flex-col ${index === 0 ? 'md:col-span-2' : ''}`}
                        >
                            <span className="flex items-start justify-between gap-4">
                                <span className="text-lg sm:text-xl font-bold text-[#F4F1EA] leading-snug">{t('skillList' + index)}</span>
                                <HiBookOpen className="text-lg text-[#C9A75D] shrink-0 mt-1" aria-hidden />
                            </span>
                            <span className={`mt-3 text-sm sm:text-[15px] text-[#A6B0BC] leading-relaxed ${index === 0 ? 'max-w-[80ch]' : ''}`}>
                                {t('skillDescription' + index)}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
