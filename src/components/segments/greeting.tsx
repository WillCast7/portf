import { useTranslation } from 'react-i18next';
import hvEng from '../../assets/documents/eng.pdf';
import hvEsp from '../../assets/documents/esp.pdf';
import portrait from '../../assets/final.webp';
import { AiOutlineWhatsApp, AiFillGithub, AiOutlineLinkedin, AiOutlineMail, AiOutlineDownload, AiOutlineArrowDown } from "react-icons/ai";

export default function Greeting() {
    const { t, i18n } = useTranslation();
    const es = i18n.language.startsWith('es');

    const resumeUrl = es ? hvEsp : hvEng;
    const date = new Date();
    const year = date.getFullYear();
    const yearsDBA = 5;
    const yearsBuildingSoftware = year - 2019;
    const yearsOfExperience = yearsDBA + yearsBuildingSoftware;

    const facts = [
        { label: es ? 'Tecnología' : 'Technology', value: yearsOfExperience + '+', unit: es ? 'años' : 'years' },
        { label: es ? 'Construyendo software' : 'Building software', value: yearsBuildingSoftware + '+', unit: es ? 'años' : 'years' },
        { label: es ? 'Proyectos entregados' : 'Delivered projects', value: '15+', unit: es ? 'proyectos' : 'projects' },
        { label: es ? 'Inglés' : 'English', value: 'B2', unit: es ? 'técnico' : 'technical' },
    ];

    const socials = [
        { href: 'https://www.linkedin.com/in/willcast7', label: 'LinkedIn', icon: <AiOutlineLinkedin /> },
        { href: 'https://github.com/WillCast7', label: 'GitHub', icon: <AiFillGithub /> },
        { href: 'https://wa.me/573023424366', label: 'WhatsApp', icon: <AiOutlineWhatsApp /> },
        { href: 'mailto:williamisrael210@gmail.com', label: 'Email', icon: <AiOutlineMail /> },
    ];

    return (
        <section id="greeting" className="relative w-full bg-[#0B0F17] pt-20 sm:pt-24 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-10">
            <div className="relative max-w-7xl mx-auto sheet-grid">
                {/* Sheet frame, drawn once on load */}
                <span aria-hidden className="absolute left-0 right-0 top-0 h-px bg-[color:var(--line)] draw-x" />
                <span aria-hidden className="absolute left-0 right-0 bottom-0 h-px bg-[color:var(--line)] draw-x delay-1" />
                <span aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-[color:var(--line)] draw-y" />
                <span aria-hidden className="absolute top-0 bottom-0 right-0 w-px bg-[color:var(--line)] draw-y delay-1" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 lg:pt-16 pb-10 lg:pb-12">
                    {/* Name, role and actions */}
                    <div className="lg:col-span-7 flex flex-col">
                        <h1 className="settle font-extrabold tracking-[-0.035em] leading-[0.92] text-[clamp(3.25rem,1.6rem+7vw,7rem)] text-[#F4F1EA]">
                            William
                            <br />
                            <span className="text-[#2DD4BF]">Castaño</span>
                        </h1>

                        <div className="dim mt-6 sm:mt-7 max-w-[34rem] settle delay-1">
                            <span className="whitespace-nowrap">
                                {es ? yearsOfExperience + '+ años' : yearsOfExperience + '+ years'}
                                <span className="hidden sm:inline">{es ? ' · de experiencia en tecnologia' : ' · tech experience'}</span>
                            </span>
                        </div>

                        <p className="settle delay-2 mt-7 text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#F4F1EA] leading-snug">
                            {t('presentationProfession')}
                        </p>
                        <p className="settle delay-2 mt-2 text-sm sm:text-base font-medium text-[#E2C88A] tracking-wide">
                            {t('presentationStack')}
                        </p>

                        <p className="settle delay-2 mt-6 max-w-[38rem] text-base sm:text-lg text-[#A6B0BC] leading-relaxed">
                            {t('presentationValue')}
                        </p>

                        <div className="mt-9 flex flex-col sm:flex-row gap-3">
                            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                                <AiOutlineDownload className="text-lg" />
                                <span>{es ? 'Descargar hoja de vida' : 'Download resume'}</span>
                            </a>
                            <a href="#projects" className="btn btn-line">
                                <span>{es ? 'Ver proyectos' : 'View projects'}</span>
                                <AiOutlineArrowDown className="text-base" />
                            </a>
                        </div>

                        <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            {socials.map((s) => (
                                <li key={s.label}>
                                    <a
                                        href={s.href}
                                        target={s.href.startsWith('http') ? '_blank' : undefined}
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-[#A6B0BC] hover:text-[#E2C88A] transition-colors"
                                    >
                                        <span className="text-lg text-[#2DD4BF]">{s.icon}</span>
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Portrait as a framed detail with callout */}
                    <figure className="lg:col-span-5 settle delay-1 relative flex flex-col items-center lg:items-end justify-center">
                        <div className="relative w-[78%] max-w-[22rem] sm:max-w-[24rem]">
                            <span aria-hidden className="absolute -inset-3 sm:-inset-4 border border-[color:var(--line-soft)]" />
                            <span aria-hidden className="absolute -top-3 sm:-top-4 -left-3 sm:-left-4 w-5 h-5 border-t border-l border-[#C9A75D]" />
                            <span aria-hidden className="absolute -bottom-3 sm:-bottom-4 -right-3 sm:-right-4 w-5 h-5 border-b border-r border-[#C9A75D]" />
                            <img
                                src={portrait}
                                alt="William Castaño"
                                className="relative w-full aspect-[4/5] object-cover border border-[color:var(--line)]"
                            />
                        </div>
                        <figcaption className="mt-8 w-[78%] max-w-[22rem] sm:max-w-[24rem] flex items-center gap-3">
                            <span aria-hidden className="h-px flex-1 bg-[color:var(--line)]" />
                            <span className="label">Cali, Colombia · {es ? 'Remoto' : 'Remote'}</span>
                        </figcaption>
                    </figure>
                </div>

                {/* Title block with the key facts */}
                <dl className="titleblock grid-cols-2 md:grid-cols-4 mx-5 sm:mx-10 lg:mx-14 mb-8 sm:mb-10 bg-[#0B0F17]/70">
                    {facts.map((f) => (
                        <div key={f.label}>
                            <dt className="label">{f.label}</dt>
                            <dd className="flex items-baseline gap-2">
                                <span className="text-2xl sm:text-3xl font-extrabold text-[#F4F1EA] tabular">{f.value}</span>
                                <span className="text-xs sm:text-sm text-[#A6B0BC]">{f.unit}</span>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
