'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { BusinessInfo } from '@/domain/types';
import type { ContactServices } from '@/services/contact/contracts';
import { createContactServices } from '@/services/contact/factory';

/**
 * Dependency injection via React context: components ask for abstractions,
 * the provider decides the implementations (DIP). Only serialisable data
 * (`business`) crosses the server → client boundary; services are built here.
 */
interface AppServices {
  readonly business: BusinessInfo;
  readonly contact: ContactServices;
}

const ServicesContext = createContext<AppServices | null>(null);

interface ServicesProviderProps {
  readonly business: BusinessInfo;
  readonly children: ReactNode;
}

export function ServicesProvider({ business, children }: ServicesProviderProps) {
  const value = useMemo(
    () => ({ business, contact: createContactServices(business) }),
    [business],
  );
  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>;
}

function useServices(): AppServices {
  const ctx = useContext(ServicesContext);
  if (!ctx) throw new Error('useServices must be used inside <ServicesProvider>');
  return ctx;
}

export const useBusiness = (): BusinessInfo => useServices().business;
export const useContact = (): ContactServices => useServices().contact;
