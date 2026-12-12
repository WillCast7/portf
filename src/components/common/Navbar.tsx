import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { AiOutlineDownload } from 'react-icons/ai';
import hvEng from '../../assets/documents/eng.pdf';
import hvEsp from '../../assets/documents/esp.pdf';

export default function Navbar() {
    const { t, i18n } = useTranslation();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const currentLang = i18n.language.startsWith('es') ? 'es' : 'en';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleLanguage = () => {
        i18n.changeLanguage(currentLang === 'es' ? 'en' : 'es');
    };

    const resumeUrl = currentLang === 'es' ? hvEsp : hvEng;

    const navLinks = [
        { href: '#about', label: t('aboutMeTitle') },
        { href: '#experience', label: t('experienceTitle') },
        { href: '#technologies', label: t('technologiesTitle') },
        { href: '#skills', label: t('skillsTitle') },
        { href: '#projects', label: t('portfolioTitle') },
        { href: '#education', label: t('educationTitle') },
        { href: '#contact', label: currentLang === 'es' ? 'Contacto' : 'Contact' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
                scrolled || mobileMenuOpen ? 'bg-[#0B0F17] border-b border-[color:var(--line)]' : 'bg-transparent border-b border-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-6">
                <a href="#greeting" className="flex items-baseline gap-3 text-[#F4F1EA] shrink-0">
                    <span className="font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap">William Castaño</span>
                    <span className="hidden md:inline label">{currentLang === 'es' ? 'Arquitecto & IA' : 'Architect & AI'}</span>
                </a>

                <nav className="hidden xl:flex items-center gap-7" aria-label={currentLang === 'es' ? 'Secciones' : 'Sections'}>
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-[13px] font-medium text-[#A6B0BC] hover:text-[#F4F1EA] transition-colors whitespace-nowrap"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2 sm:gap-3">
                    <button
                        onClick={toggleLanguage}
                        className="flex items-center h-9 px-3 border border-[color:var(--line)] rounded-[2px] text-xs font-semibold tracking-[0.12em] bg-transparent"
                        aria-label={currentLang === 'es' ? 'Switch to English' : 'Cambiar a español'}
                    >
                        <span className={currentLang === 'es' ? 'text-[#C9A75D]' : 'text-[#7C8794]'}>ES</span>
                        <span className="text-[#7C8794] mx-1.5">/</span>
                        <span className={currentLang === 'en' ? 'text-[#C9A75D]' : 'text-[#7C8794]'}>EN</span>
                    </button>

                    <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-sm hidden sm:inline-flex">
                        <AiOutlineDownload className="text-base" />
                        <span>{t('curriculumVitaeButton')}</span>
                    </a>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="xl:hidden h-9 w-9 flex items-center justify-center border border-[color:var(--line)] rounded-[2px] text-[#F4F1EA] bg-transparent"
                        aria-label={currentLang === 'es' ? 'Abrir menú' : 'Open menu'}
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <HiX className="text-xl" /> : <HiMenuAlt3 className="text-xl" />}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="xl:hidden bg-[#0B0F17] border-t border-[color:var(--line-soft)] px-4 sm:px-6 pb-6">
                    <nav className="flex flex-col" aria-label={currentLang === 'es' ? 'Secciones' : 'Sections'}>
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="py-3.5 text-base font-semibold text-[#F4F1EA] border-b border-[color:var(--line-soft)] hover:text-[#C9A75D]"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className="btn btn-gold w-full mt-5"
                    >
                        <AiOutlineDownload className="text-base" />
                        <span>{t('curriculumVitaeButton')}</span>
                    </a>
                </div>
            )}
        </header>
    );
}
