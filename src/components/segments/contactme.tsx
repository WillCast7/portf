import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AiOutlineWhatsApp, AiFillGithub, AiOutlineLinkedin, AiOutlineCheck, AiOutlineCopy, AiOutlineArrowUp, AiOutlineDownload } from "react-icons/ai";
import hvEng from '../../assets/documents/eng.pdf';
import hvEsp from '../../assets/documents/esp.pdf';

export default function ContactMe() {
    const { t, i18n } = useTranslation();
    const es = i18n.language.startsWith('es');
    const [copied, setCopied] = useState(false);
    const emailAddress = "williamisrael210@gmail.com";

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(emailAddress);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            window.location.href = `mailto:${emailAddress}`;
        }
    };

    const channels = [
        { label: 'WhatsApp', value: '+57 302 342 4366', href: 'https://wa.me/573023424366', icon: <AiOutlineWhatsApp /> },
        { label: 'LinkedIn', value: '/in/willcast7', href: 'https://www.linkedin.com/in/willcast7', icon: <AiOutlineLinkedin /> },
        { label: 'GitHub', value: '@WillCast7', href: 'https://github.com/WillCast7', icon: <AiFillGithub /> },
    ];

    return (
        <section id="contact" className="w-full pt-20 md:pt-28 pb-10 px-4 sm:px-6 lg:px-10 bg-[#0B0F17]">
            <div className="max-w-7xl mx-auto">
                <div className="relative border border-[color:var(--line)] sheet-grid">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14">
                            <h2 className="sheet-title max-w-[16ch]">
                                {es ? 'Abierto a nuevos desafíos.' : 'Open to new challenges.'}
                            </h2>
                            <p className="mt-5 text-base sm:text-lg text-[#A6B0BC] leading-relaxed max-w-[52ch]">
                                {es
                                    ? 'Trabajo en remoto desde Cali, Colombia, con equipos de cualquier zona horaria. Si tienes un proyecto o una vacante en la que pueda aportar, escríbeme.'
                                    : 'I work remotely from Cali, Colombia, with teams in any time zone. If you have a project or an open role where I can contribute, get in touch.'}
                            </p>

                            <div className="mt-9 flex flex-col sm:flex-row gap-3">
                                <a href={`mailto:${emailAddress}`} className="btn btn-gold">
                                    {es ? 'Escribirme un correo' : 'Send me an email'}
                                </a>
                                <a href={es ? hvEsp : hvEng} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                                    <AiOutlineDownload className="text-base" />
                                    {t('curriculumVitaeButton')}
                                </a>
                            </div>
                        </div>

                        {/* Contact title block */}
                        <dl className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[color:var(--line)] bg-[#0B0F17]/80 flex flex-col">
                            <div className="px-6 sm:px-8 py-5 border-b border-[color:var(--line)]">
                                <dt className="label">Email</dt>
                                <dd className="mt-1.5 flex items-center justify-between gap-3">
                                    <a href={`mailto:${emailAddress}`} className="text-sm sm:text-base font-semibold text-[#F4F1EA] link-line truncate">
                                        {emailAddress}
                                    </a>
                                    <button
                                        type="button"
                                        onClick={copyEmail}
                                        aria-live="polite"
                                        className={`shrink-0 inline-flex items-center gap-1.5 h-8 px-3 rounded-[2px] border text-xs font-semibold bg-transparent transition-colors ${copied ? 'border-[#2DD4BF] text-[#2DD4BF]' : 'border-[color:var(--line)] text-[#A6B0BC] hover:text-[#C9A75D] hover:border-[color:var(--gold-line)]'
                                            }`}
                                    >
                                        {copied ? <AiOutlineCheck /> : <AiOutlineCopy />}
                                        {copied ? (es ? 'Copiado' : 'Copied') : (es ? 'Copiar' : 'Copy')}
                                    </button>
                                </dd>
                            </div>
                            {channels.map((c) => (
                                <div key={c.label} className="border-b border-[color:var(--line)] last:border-b-0">
                                    <dt className="sr-only">{c.label}</dt>
                                    <dd>
                                        <a
                                            href={c.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-center justify-between gap-4 px-6 sm:px-8 py-5 hover:bg-[#0E1622] transition-colors"
                                        >
                                            <span>
                                                <span className="label block">{c.label}</span>
                                                <span className="block mt-1.5 text-sm sm:text-base font-semibold text-[#F4F1EA] group-hover:text-[#E2C88A] transition-colors">{c.value}</span>
                                            </span>
                                            <span className="text-2xl text-[#2DD4BF] group-hover:text-[#C9A75D] transition-colors">{c.icon}</span>
                                        </a>
                                    </dd>
                                </div>
                            ))}
                            <div className="px-6 sm:px-8 py-5 border-t border-[color:var(--line)] mt-auto">
                                <dt className="label">{es ? 'Ubicación' : 'Location'}</dt>
                                <dd className="mt-1.5 text-sm text-[#F4F1EA]">
                                    Cali, Colombia · {es ? 'remoto e híbrido' : 'remote and hybrid'}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                <footer className="mt-10 pt-6 border-t border-[color:var(--line-soft)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7C8794]">
                    <span>&copy; {new Date().getFullYear()} William Castaño</span>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="inline-flex items-center gap-2 h-9 px-3 rounded-[2px] border border-[color:var(--line)] text-[#A6B0BC] hover:text-[#C9A75D] hover:border-[color:var(--gold-line)] bg-transparent"
                        aria-label={es ? 'Volver arriba' : 'Back to top'}
                    >
                        <AiOutlineArrowUp />
                        <span>{es ? 'Volver arriba' : 'Back to top'}</span>
                    </button>
                </footer>
            </div>
        </section>
    );
}
