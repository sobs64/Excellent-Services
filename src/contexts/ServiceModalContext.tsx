import { createContext, useContext, useState, ReactNode } from "react";

interface ServiceModalContextType {
  selectedService: number | null;
  setSelectedService: (index: number | null) => void;
  openServiceModal: (serviceName: string) => void;
}

const ServiceModalContext = createContext<ServiceModalContextType | undefined>(undefined);

export const useServiceModal = () => {
  const context = useContext(ServiceModalContext);
  if (!context) {
    throw new Error("useServiceModal must be used within ServiceModalProvider");
  }
  return context;
};

export const ServiceModalProvider = ({ children }: { children: ReactNode }) => {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  // Map service names to indices for footer links
  const serviceNameMap: { [key: string]: number } = {
    "Security Services": 0,
    "Housekeeping": 1,
    "Electrical & Plumbing": 2,
    "Landscaping": 3,
    "Pool Operations": 4,
    "STP/WTP Operations": 5,
    "Pest Control": 6,
    "Labour Contract": 7,
    "Training & Skill Development": 8,
    "Housekeeping Materials": 9,
  };

  const openServiceModal = (serviceName: string) => {
    const index = serviceNameMap[serviceName];
    if (index !== undefined) {
      setSelectedService(index);
      // Scroll to services section
      const element = document.getElementById("services");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <ServiceModalContext.Provider value={{ selectedService, setSelectedService, openServiceModal }}>
      {children}
    </ServiceModalContext.Provider>
  );
};
