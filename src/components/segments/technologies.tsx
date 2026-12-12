import { useState } from "react";
import { useTranslation } from "react-i18next";

const techImages = import.meta.glob<{ default: string }>('../../assets/technologies/*.{png,svg}', { eager: true });

type Category = 'backend' | 'data' | 'cloud' | 'frontend' | 'ia';
type Filter = 'all' | Category;

interface TechItem {
    id: number;
    category: Category;
}

export default function Technologies() {
    const { t, i18n } = useTranslation();
    const es = i18n.language.startsWith('es');
    const [activeFilter, setActiveFilter] = useState<Filter>('all');

    const getTechImageUrl = (iconName: string) => techImages[`../../assets/technologies/${iconName}`]?.default || '';

    const techItems: TechItem[] = [
        // Backend & Architecture
        { id: 0, category: 'backend' },   // Java
        { id: 1, category: 'backend' },   // Spring Boot
        { id: 2, category: 'backend' },   // WebFlux
        { id: 3, category: 'backend' },   // Kafka
        { id: 4, category: 'backend' },   // PHP
        { id: 5, category: 'backend' },   // Laravel
        { id: 6, category: 'backend' },   // Python
        { id: 7, category: 'backend' },   // Ruby
        { id: 8, category: 'backend' },   // Rails
        { id: 9, category: 'backend' },   // C#
        { id: 10, category: 'backend' },  // .NET
        { id: 16, category: 'backend' },  // NodeJS
        // Data & SQL
        { id: 17, category: 'data' },     // SQL
        { id: 18, category: 'data' },     // MySQL
        { id: 19, category: 'data' },     // PostgreSQL
        { id: 20, category: 'data' },     // SQL Server
        { id: 21, category: 'data' },     // MongoDB
        // Cloud & DevOps
        { id: 22, category: 'cloud' },    // AWS
        { id: 23, category: 'cloud' },    // GCP
        { id: 24, category: 'cloud' },    // Docker
        { id: 25, category: 'cloud' },    // Git
        { id: 26, category: 'cloud' },    // Jenkins
        { id: 27, category: 'cloud' },    // Linux
        // Frontend & Mobile
        { id: 11, category: 'frontend' }, // JavaScript
        { id: 12, category: 'frontend' }, // TypeScript
        { id: 13, category: 'frontend' }, // Angular
        { id: 14, category: 'frontend' }, // React
        { id: 15, category: 'frontend' }, // Vue
        // AI-assisted development
        { id: 28, category: 'ia' },       // Antigravity
        { id: 29, category: 'ia' },       // Claude
        { id: 30, category: 'ia' },       // OpenCode
        { id: 31, category: 'ia' },       // Kiro
    ];

    const filteredItems = activeFilter === 'all' ? techItems : techItems.filter((item) => item.category === activeFilter);
    const count = (key: Filter) => (key === 'all' ? techItems.length : techItems.filter((i) => i.category === key).length);

    const categories: { key: Filter; label: string }[] = [
        { key: 'all', label: es ? 'Todas' : 'All' },
        { key: 'backend', label: 'Backend & Core' },
        { key: 'data', label: es ? 'Bases de datos' : 'Databases' },
        { key: 'cloud', label: 'Cloud & DevOps' },
        { key: 'frontend', label: 'Frontend & Mobile' },
        { key: 'ia', label: es ? 'IA' : 'AI' },
    ];

    return (
        <section id="technologies" className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-10 bg-[#0B0F17]">
            <div className="max-w-7xl mx-auto">
                <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 md:mb-12">
                    <h2 className="sheet-title lg:col-span-6">
                        {es ? 'Ecosistema tecnológico' : 'Technology ecosystem'}
                    </h2>
                    <p className="lg:col-span-6 lg:pt-3 text-base text-[#A6B0BC] leading-relaxed">
                        {t('technologiesDescription')}
                    </p>
                </header>

                {/* Legend / filters */}
                <div role="tablist" aria-label={es ? 'Filtrar tecnologías' : 'Filter technologies'} className="flex flex-wrap gap-2 mb-8">
                    {categories.map((cat) => {
                        const active = activeFilter === cat.key;
                        return (
                            <button
                                key={cat.key}
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveFilter(cat.key)}
                                className={`h-10 px-4 rounded-[2px] text-[13px] font-semibold border transition-colors ${
                                    active
                                        ? 'bg-[#C9A75D] border-[#C9A75D] text-[#0B0F17]'
                                        : 'bg-transparent border-[color:var(--line)] text-[#A6B0BC] hover:text-[#F4F1EA] hover:border-[color:var(--gold-line)]'
                                }`}
                            >
                                {cat.label}
                                <span className={`ml-2 tabular ${active ? 'text-[#0B0F17]/70' : 'text-[#7C8794]'}`}>{count(cat.key)}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Parts schedule */}
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 border-t border-l border-[color:var(--line-soft)]">
                    {filteredItems.map((item) => {
                        const iconName = t('technologyIcon' + item.id);
                        const iconTitle = t('technologyIconName' + item.id);
                        const imgSrc = getTechImageUrl(iconName);
                        return (
                            <li
                                key={item.id}
                                className="group flex items-center gap-3 px-4 py-4 sm:py-5 border-r border-b border-[color:var(--line-soft)] hover:bg-[#0E1622] transition-colors"
                            >
                                <span className="w-10 h-10 shrink-0 flex items-center justify-center rounded-[2px] bg-[#F4F1EA] p-1.5">
                                    {imgSrc && <img src={imgSrc} alt="" className="max-w-full max-h-full object-contain" loading="lazy" />}
                                </span>
                                <span className="text-sm font-semibold text-[#F4F1EA] group-hover:text-[#E2C88A] transition-colors truncate">
                                    {iconTitle}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
