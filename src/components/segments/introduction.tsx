import { useTranslation } from "react-i18next";
import myPhoto from '../../assets/final.webp';
import { AiOutlineTrophy } from "react-icons/ai";

export default function Introduction() {
    const { t, i18n } = useTranslation();
    const es = i18n.language.startsWith('es');

    const pillars = es
        ? [
            { title: 'Arquitectura & Backend', body: 'Modelo C4, microservicios y DDD sobre Java/Spring Boot y WebFlux. Especificaciones SDD con calidad bajo ISO 25010.' },
            { title: 'Fintech & Integraciones', body: 'Banca con ISO 8583 y APIs REST, SAP, WhatsApp Business API y Binance, sobre AWS/Azure y PostgreSQL, SQL Server y MySQL.' },
            { title: 'Ingeniería de IA', body: 'RAG con pgvector, Spring AI y LLMs locales (Ollama, LM Studio); bots conversacionales y desarrollo asistido por IA.' },
        ]
        : [
            { title: 'Architecture & Backend', body: 'C4 Model, microservices and DDD on Java/Spring Boot and WebFlux. SDD specifications with quality aligned to ISO/IEC 25010.' },
            { title: 'Fintech & Integrations', body: 'Banking with ISO 8583 and REST APIs, SAP, WhatsApp Business API and Binance, on AWS/Azure with PostgreSQL, SQL Server and MySQL.' },
            { title: 'AI Engineering', body: 'RAG with pgvector, Spring AI and local LLMs (Ollama, LM Studio); conversational bots and AI-assisted development.' },
        ];

    const profile = [
        { label: es ? 'Ubicación' : 'Location', value: es ? 'Cali, Colombia · remoto global' : 'Cali, Colombia · remote, global' },
        { label: es ? 'Idiomas' : 'Languages', value: es ? 'Español nativo · Inglés B2 técnico' : 'Native Spanish · Technical English B2' },
        { label: es ? 'Metodología' : 'Methodology', value: 'SDD · Scrum · Kaizen' },
    ];

    return (
        <section id="about" className="w-full py-20 md:py-28 px-4 sm:px-6 lg:px-10 bg-[#0B0F17]">
            <div className="max-w-7xl mx-auto">
                <header className="max-w-3xl mb-12 md:mb-16">
                    <h2 className="sheet-title">
                        {es ? 'Ingeniería, arquitectura y enfoque a resultados' : 'Engineering, architecture and business impact'}
                    </h2>
                    <div aria-hidden className="mt-6 h-px w-24 bg-[#C9A75D]" />
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Profile sheet */}
                    <aside className="lg:col-span-4 border border-[color:var(--line-soft)] bg-[#0E1622]">
                        <div className="flex gap-4 items-center p-5 border-b border-[color:var(--line-soft)]">
                            <img
                                src={myPhoto}
                                className="w-20 h-24 object-cover border border-[color:var(--line)]"
                                alt="William Castaño"
                                loading="lazy"
                            />
                            <div>
                                <p className="text-lg font-bold text-[#F4F1EA] leading-tight">William Castaño</p>
                                <p className="mt-1 text-sm text-[#2DD4BF] font-medium">Software Architect &amp; AI Engineer</p>
                            </div>
                        </div>
                        <dl>
                            {profile.map((p) => (
                                <div key={p.label} className="px-5 py-4 border-b border-[color:var(--line-soft)]">
                                    <dt className="label">{p.label}</dt>
                                    <dd className="mt-1 text-sm text-[#F4F1EA]">{p.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="flex items-start gap-3 px-5 py-4">
                            <AiOutlineTrophy className="text-xl text-[#C9A75D] shrink-0 mt-0.5" aria-hidden />
                            <p className="text-sm text-[#A6B0BC] leading-snug">{t('aboutMeItem1')}</p>
                        </div>
                    </aside>

                    {/* Narrative */}
                    <div className="lg:col-span-8">
                        <p className="text-lg sm:text-xl lg:text-[1.375rem] leading-relaxed text-[#F4F1EA] font-medium max-w-[62ch]">
                            {t('aboutMeItem2')}
                        </p>
                        <div className="mt-6 space-y-4 max-w-[68ch]">
                            <p className="text-base leading-relaxed text-[#A6B0BC]">{t('aboutMeResume1')}</p>
                            <p className="text-base leading-relaxed text-[#A6B0BC]">{t('aboutMeResume2')}</p>
                        </div>

                        {/* Specification row */}
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-[color:var(--line)]">
                            {pillars.map((p, i) => (
                                <div
                                    key={p.title}
                                    className={`pt-5 pb-6 md:pr-6 ${i > 0 ? 'md:pl-6 md:border-l border-t md:border-t-0 border-[color:var(--line-soft)]' : ''}`}
                                >
                                    <h3 className="text-base font-bold text-[#F4F1EA]">{p.title}</h3>
                                    <p className="mt-2 text-sm text-[#A6B0BC] leading-relaxed">{p.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
