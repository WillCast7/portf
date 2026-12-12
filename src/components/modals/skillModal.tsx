import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { HiOutlineX } from 'react-icons/hi';

type ModalProps = {
    isOpen: boolean;
    closeModal: () => void;
    modalIndex: number;
};

const SkillModal: React.FC<ModalProps> = ({ isOpen, closeModal, modalIndex }) => {
    const { t } = useTranslation();

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', onKey);
        };
    }, [isOpen, closeModal]);

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F17]/85 p-4 sm:p-6" onClick={closeModal}>
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="skill-modal-title"
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0E1622] border border-[color:var(--line)] rounded-[2px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-8 pb-5 border-b border-[color:var(--line-soft)]">
                    <h2 id="skill-modal-title" className="text-xl sm:text-2xl font-bold text-[#F4F1EA] leading-snug">
                        {t('skillList' + modalIndex)}
                    </h2>
                    <button
                        onClick={closeModal}
                        className="h-9 w-9 shrink-0 flex items-center justify-center border border-[color:var(--line)] rounded-[2px] text-[#A6B0BC] hover:text-[#F4F1EA] hover:border-[color:var(--gold-line)] bg-transparent"
                        aria-label={t('closeButton')}
                    >
                        <HiOutlineX className="text-lg" />
                    </button>
                </div>

                <p className="px-6 sm:px-8 py-6 text-base text-[#A6B0BC] leading-relaxed">
                    {t('skillDescription' + modalIndex)}
                </p>

                <div className="flex justify-end px-6 sm:px-8 pb-6 sm:pb-8">
                    <button onClick={closeModal} className="btn btn-line btn-sm w-full sm:w-auto">
                        {t('closeButton')}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SkillModal;
