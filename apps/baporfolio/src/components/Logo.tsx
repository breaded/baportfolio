import clsx from 'clsx';

interface LogoProps {
  active?: boolean;
}

function Logo({ active = false }: LogoProps) {
  return (
    <div className={clsx('flex items-center gap-1.5 font-[1000] leading-none')}>
      <div
        className={clsx(
          'border-box flex h-8 w-8 items-center justify-center rounded-xl border-2',
          'sm:h-6 sm:w-6 sm:rounded-lg',
          active
            ? 'border-cyan bg-cyan dark:border-cyan dark:bg-cyan'
            : 'border-cyan dark:border-cyan'
        )}
      >
        <div
          className={clsx(
            'h-3.5 w-0.5 rotate-12 rounded-full',
            'sm:h-3 sm:w-0.5',
            active ? 'bg-white' : 'bg-cyan dark:bg-cyan'
          )}
        />
      </div>
      <div className={clsx('-mt-1 hidden text-xl', 'sm:block')}>
        <span className={clsx('text-slate-900', 'dark:text-slate-200')}>BA</span>
        <span className={clsx('text-cyan', 'dark:text-cyan')}>PORTFOLIO</span>
      </div>
    </div>
  );
}

export default Logo;
