import { useState } from 'react';
import {
  GlobalContext,
  globalContextValue,
  type GlobalContextType,
} from './GlobalContext';

export const GlobalContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [contextState] = useState<GlobalContextType>({
    ...globalContextValue,
  });

  return (
    <GlobalContext.Provider value={contextState}>
      {children}
    </GlobalContext.Provider>
  );
};
