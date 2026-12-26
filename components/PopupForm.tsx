import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone } from 'lucide-react';
import { useFormContext } from '../context/FormContext';

const EMAIL = 'sergiu@iterio.ro';
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Solicitare analiză gratuită')}`;

// Contact panel: no input fields, nothing is sent or stored by the site.
const PopupForm: React.FC = () => {
  const { isOpen, closeForm } = useFormContext();
  const modalRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeForm();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeForm]);

  // Focus trap and management
  useEffect(() => {
    if (!isOpen) return;

    // Store element that opened the panel
    const previousActiveElement = document.activeElement as HTMLElement;

    const timer = setTimeout(() => emailRef.current?.focus(), 100);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Keep Tab inside the panel
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !modalRef.current) return;

      const focusable = modalRef.current.querySelectorAll<HTMLElement>('button, a[href]');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!modalRef.current.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleTab);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleTab);
      // Return focus to trigger button
      previousActiveElement?.focus();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeForm}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-[480px] bg-[#0a0a0a] border border-white/10 rounded-[24px] shadow-[0_0_50px_-12px_rgba(146,63,252,0.25)] overflow-y-auto max-h-[90vh] p-6 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              type="button"
              onClick={closeForm}
              aria-label="Închide"
              className="absolute top-4 right-4 p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
            >
              <X size={20} />
            </button>

            <h2 id="modal-title" className="text-2xl font-bold text-white font-inter mb-2 pr-12">
              Solicită Analiza Gratuită
            </h2>
            <p className="text-white/60 text-sm mb-6">
              Scrie-ne sau sună-ne și spune-ne ce vrei să automatizezi.
            </p>

            <a
              ref={emailRef}
              href={MAILTO}
              className="w-full bg-btn-gradient text-white font-semibold py-4 rounded-xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              Trimite un email
            </a>

            <p className="mt-5 text-center text-white select-all">{EMAIL}</p>

            <a
              href="tel:+40757407227"
              className="mt-2 py-3 flex items-center justify-center gap-2 text-brand-lightPurple hover:underline"
            >
              <Phone size={16} />
              +40 757 407 227
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PopupForm;
