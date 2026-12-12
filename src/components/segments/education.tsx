import { useTranslation } from 'react-i18next';

export default function Education() {
    const { t, i18n } = useTranslation();
    const es = i18n.language.startsWith('es');

    const educationIndices = [2, 1, 0, 3]; // Engineering, MinTIC, Technician, Continuous

    return (
        <section id="education" className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-10 bg-[#0A1019] border-y border-[color:var(--line-soft)]">
            <div className="max-w-7xl mx-auto">
                <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 md:mb-14">
                    <h2 className="sheet-title lg:col-span-6">
                        {es ? 'Formación académica' : 'Education'}
                    </h2>
                    <p className="lg:col-span-6 lg:pt-3 text-base text-[#A6B0BC] leading-relaxed">
                        {t('educationDescription')}
                    </p>
                </header>

                {/* Schedule table */}
                <div role="table" className="border-t border-[color:var(--line)]">
                    <div role="row" className="hidden md:grid grid-cols-12 gap-6 py-3 border-b border-[color:var(--line-soft)]">
                        <span role="columnheader" className="label col-span-2">{es ? 'Año' : 'Year'}</span>
                        <span role="columnheader" className="label col-span-4">{es ? 'Programa' : 'Program'}</span>
                    </div>
                    {educationIndices.map((index) => {
                        const year = t('educationYear' + index);
                        return (
                            <div
                                role="row"
                                key={index}
                                className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-2 py-7 border-b border-[color:var(--line-soft)]"
                            >
                                <span role="cell" className="md:col-span-2 text-base font-bold text-[#C9A75D] tabular">
                                    {year === '-' ? (es ? 'Continua' : 'Ongoing') : year}
                                </span>
                                <span role="cell" className="md:col-span-4">
                                    <span className="block text-lg font-bold text-[#F4F1EA] leading-snug">{t('educationTitle' + index)}</span>
                                    <span className="block mt-1 text-sm font-semibold text-[#2DD4BF]">{t('educationEnterprise' + index)}</span>
                                </span>
                                <span role="cell" className="md:col-span-6 text-sm sm:text-[15px] text-[#A6B0BC] leading-relaxed max-w-[70ch]">
                                    {t('educationDescription' + index)}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
