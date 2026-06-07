'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'user' | 'broker' | 'admin';

interface RoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  brokerVerified: boolean;
  setBrokerVerified: (verified: boolean) => void;
  brokerId: string;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>('user');
  const [brokerVerified, setBrokerVerified] = useState(false);
  const [brokerId, setBrokerId] = useState('');
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedRole = localStorage.getItem('userRole') as UserRole || 'user';
      const savedBrokerId = localStorage.getItem('brokerId') || `broker-${Date.now()}`;
      const savedVerified = localStorage.getItem('brokerVerified') === 'true';
      
      setRoleState(savedRole);
      setBrokerId(savedBrokerId);
      setBrokerVerified(savedVerified);
      setMounted(true);
    }
  }, []);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    if (typeof window !== 'undefined') {
      localStorage.setItem('userRole', newRole);
      if (newRole === 'broker' && !brokerId) {
        const id = `broker-${Date.now()}`;
        setBrokerId(id);
        localStorage.setItem('brokerId', id);
      }
    }
  };

  const setBrokerVerifiedWrapper = (verified: boolean) => {
    setBrokerVerified(verified);
    if (typeof window !== 'undefined') {
      localStorage.setItem('brokerVerified', verified.toString());
    }
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <RoleContext.Provider value={{ role, setRole, brokerVerified, setBrokerVerified: setBrokerVerifiedWrapper, brokerId }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within RoleProvider');
  }
  return context;
}
