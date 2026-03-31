import { createContext, useContext, useState, ReactNode } from "react";

interface CompanyContextType {
  companyName: string;
  setCompanyName: (name: string) => void;
  logoUrl: string | null;
  setLogoUrl: (url: string | null) => void;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export function CompanyProvider({ children }: { children: ReactNode }) {
  const [companyName, setCompanyName] = useState("Linq Business");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  return (
    <CompanyContext.Provider value={{ companyName, setCompanyName, logoUrl, setLogoUrl }}>
      {children}
    </CompanyContext.Provider>
  );
}

export function useCompany() {
  const ctx = useContext(CompanyContext);
  if (!ctx) throw new Error("useCompany must be used within CompanyProvider");
  return ctx;
}
