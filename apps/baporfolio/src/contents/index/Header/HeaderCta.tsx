import { Dialog, Transition } from '@headlessui/react';
import clsx from 'clsx';
import { m, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { Fragment, useState } from 'react';

import { DocumentIcon } from '@/components/Icons';
import { Button } from '@/components/Button';

const animation = {
  hide: { x: -16, opacity: 0 },
  show: { x: 0, opacity: 1 },
};

interface HeaderCtaProps {
  isFree?: boolean;
  isFreeAnimationDuration?: number;
}

function ButtonContactMe() {
  return (
    <Link href="/work/contact">
      <Button>Get in Touch</Button>
    </Link>
  );
}

function ButtonResume({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        'inline-flex h-10 items-center gap-2 rounded-md border border-cyan px-4 text-sm font-bold text-cyan transition',
        'hover:bg-cyan/10 focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ivory'
      )}
    >
      <DocumentIcon className={clsx('h-5 w-5')} />
      RESUME
    </button>
  );
}

function AvailableForHire() {
  return (
    <div className={clsx('pointer-events-none inline-flex items-center gap-2.5 px-2.5 text-main-amber')}>
      <span className={clsx('relative flex h-2 w-2')}>
        <span className={clsx('bg-main-amber absolute -left-1 -top-1 inline-flex h-4 w-4 animate-ping rounded-full opacity-75')} />
        <span className={clsx('bg-main-amber relative inline-flex h-2 w-2 rounded-full')} />
      </span>
      AVAILABLE FOR HIRE
    </div>
  );
}

function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 translate-y-2"
              enterTo="opacity-100 translate-y-0"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-2"
            >
              <Dialog.Panel className="w-full max-w-sm rounded-xl bg-ivory p-6 shadow-xl ring-1 ring-slate-200">
                <Dialog.Title className="mb-3 text-lg font-bold text-slate-900">Select resume language</Dialog.Title>
                <div className="flex flex-col gap-3">
                  <a
                    href="/cv/Resume.pdf"
                    download
                    className="inline-flex items-center justify-center rounded-md bg-cyan px-4 py-2 font-bold text-slate-900 hover:bg-cyan/90 focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ivory"
                    onClick={onClose}
                  >
                    English (PDF)
                  </a>
                  <a
                    href="/cv/Resume-br.pdf"
                    download
                    className="inline-flex items-center justify-center rounded-md border border-cyan px-4 py-2 font-bold text-cyan hover:bg-cyan/10 focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ivory"
                    onClick={onClose}
                  >
                    Português (BR) (PDF)
                  </a>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 inline-flex items-center rounded-md px-3 py-1 text-sm text-slate-600 hover:text-slate-800"
                >
                  Cancel
                </button>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}

function HeaderCta({ isFree = true, isFreeAnimationDuration = 4 }: HeaderCtaProps) {
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  const isFreeVariants = shouldReduceMotion
    ? { hide: { x: 0, opacity: 1 }, show: { x: 0, opacity: 0 } }
    : { hide: { x: 0, opacity: 1 }, show: { x: -48, opacity: 0 } };

  return (
    <m.div className={clsx('flex items-center gap-3')} initial="hide" animate="show">
      <m.div className={clsx('relative z-20')} variants={animation} transition={{ delay: 0.1 }}>
        <ButtonContactMe />
      </m.div>

      <m.div className={clsx('relative z-10')} variants={animation} transition={{ delay: 0.2 }}>
        <ButtonResume onClick={() => setOpen(true)} />
      </m.div>

      {isFree && (
        <m.div variants={isFreeVariants} transition={{ delay: isFreeAnimationDuration, duration: 0.4 }}>
          <AvailableForHire />
        </m.div>
      )}

      <ResumeModal open={open} onClose={() => setOpen(false)} />
    </m.div>
  );
}

export default HeaderCta;
