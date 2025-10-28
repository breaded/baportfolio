import { useRouter } from 'next/router';
import { useEffect } from 'react';

interface ColorAccentProviderProps {
  defaultScheme?: 'cyan' | 'blue';
  children: JSX.Element;
}

function ColorAccentProvider({
  defaultScheme = 'cyan',
  children,
}: ColorAccentProviderProps) {
  const { pathname } = useRouter();

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', defaultScheme);

    if (pathname.includes('/work/')) {
      document.documentElement.setAttribute('data-accent', 'blue');
    }
  }, [pathname, defaultScheme]);

  return children;
}

export default ColorAccentProvider;
