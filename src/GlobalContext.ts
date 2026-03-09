import { createContext } from 'react';

export interface File {
  path: string;
}

const randomPaths = [
  'src/assets/logo.svg',
  'src/assets/background.png',
  'src/components/button.tsx',
  'src/components/compone.tsx',
  'src/components/navbar.tsx',
  'src/routes/route-one.tsx',
  'src/routes/route-two.tsx',
  'src/hooks/use-theme.ts',
  'src/utils/format-date.ts',
  'src/App.tsx',
];

export const randomFiles: File[] = randomPaths.map((path) => ({ path }));

export interface GlobalContextType {
  files: File[];
}

export const globalContextValue: GlobalContextType = {
  files: randomFiles,
};

export const GlobalContext = createContext(globalContextValue);
