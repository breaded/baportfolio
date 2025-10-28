import clsx from 'clsx';
import { useState } from 'react';

import { ExternalLink } from '@/components/Icons';
import { SectionButton } from '@/components/sections/SectionButton';
import SectionContent from '@/components/sections/SectionContent';
import SectionTitle from '@/components/sections/SectionTitle';
import AppWindow from '@/components/wireframes/AppWindow';

type ProjectKey = 'menuorb' | 'afriexchange' | 'chuffleback' | 'naneBeauty';

const projects: Record<
  ProjectKey,
  {
    title: string;
    description: string;
    href?: string;
  }
> = {
  menuorb: {
    title: 'menuorb.com',
    description:
      'Restaurant management platform for menu digitalization and ordering. Frontend: Next.js + TypeScript + Tailwind CSS. Backend: Node.js/Express. Features: Redis, webhooks, subscriptions.',
    href: 'https://menuorb.com',
  },
  afriexchange: {
    title: 'Afriexchange Dashboard',
    description:
      'Secure P2P stablecoin exchange. Frontend: React/Next.js. Backend: Node.js + TypeScript (NestJS/Express), PostgreSQL, Redis, Prisma, Socket.IO. Infrastructure: AWS, Docker. Security: JWT + refresh tokens.',
    href: 'https://afriexchange-web.vercel.app/dashboard',
  },
  chuffleback: {
    title: 'Chuffleback',
    description:
      'Full‑stack crypto payment platform. Frontend: React + TypeScript + MUI. Backend: Node.js/Express with PostgreSQL + GraphQL. Integrated Redux Toolkit and Finch API.',
  },
  naneBeauty: {
    title: 'Nane Beauty (salon management)',
    description: 'Ongoing project.',
  },
};

function ProjectsContents() {
  const [currentState, setCurrentState] = useState<ProjectKey>('menuorb');

  return (
    <>
      <SectionTitle
        title="Selected projects"
        caption="Projects"
        description="Portfolio highlights with live links."
      />
      <SectionContent>
        <div className={clsx('flex', 'lg:gap-12')}>
          <div className={clsx('hidden flex-1 flex-col gap-3 pt-8', 'lg:flex')}>
            <div className={clsx('flex flex-col gap-3')}>
              {(
                [
                  {
                    key: 'menuorb',
                    short: 'Menu digitalization & ordering platform',
                  },
                  {
                    key: 'afriexchange',
                    short: 'P2P stablecoin exchange dashboard',
                  },
                  { key: 'chuffleback', short: 'Crypto payments platform' },
                  {
                    key: 'naneBeauty',
                    short: 'Salon management app (ongoing)',
                  },
                ] as Array<{ key: ProjectKey; short: string }>
              ).map(({ key, short }) => (
                <SectionButton
                  key={key}
                  title={projects[key].title}
                  description={short}
                  icon={
                    projects[key].href ? (
                      <ExternalLink className={clsx('my-2 h-6 w-6')} />
                    ) : undefined
                  }
                  active={currentState === key}
                  onClick={() => setCurrentState(key)}
                />
              ))}
            </div>
          </div>
          <div className={clsx('w-full', 'lg:w-auto')}>
            <div className={clsx('-mt-[41px]')}>
              <div className={clsx('w-full', 'lg:h-[400px] lg:w-[600px]')}>
                <AppWindow
                  type="browser"
                  browserTabs={(
                    [
                      'menuorb',
                      'afriexchange',
                      'chuffleback',
                      'naneBeauty',
                    ] as ProjectKey[]
                  ).map((key) => ({
                    icon: projects[key].href ? (
                      <ExternalLink className="h-4 w-4" />
                    ) : (
                      <span className="h-4 w-4" />
                    ),
                    title: projects[key].title,
                    isActive: currentState === key,
                  }))}
                >
                  <div
                    className={clsx(
                      'h-full w-full overflow-auto bg-white p-4 text-sm text-slate-600',
                      'dark:bg-slate-900 dark:text-slate-400'
                    )}
                  >
                    <h3
                      className={clsx(
                        'mb-2 text-lg font-bold text-slate-800',
                        'dark:text-slate-200'
                      )}
                    >
                      {projects[currentState].title}
                    </h3>
                    <p className={clsx('mb-4')}>
                      {projects[currentState].description}
                    </p>
                    {projects[currentState].href && (
                      <a
                        href={projects[currentState].href}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className={clsx(
                          'text-cyan inline-flex items-center gap-2 underline',
                          'dark:text-cyan'
                        )}
                      >
                        Visit project <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </AppWindow>
              </div>
            </div>
          </div>
        </div>
      </SectionContent>
    </>
  );
}

export default ProjectsContents;
