import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createCulture,
  createDestination,
  createReport,
  createUmkm,
  deleteDestination,
  fetchAllData,
  resetDemoData,
  updateReportStatus,
} from '../lib/dataService';
import type {
  CulturalItem,
  Destination,
  InfrastructureReport,
  ReportStatus,
  UmkmItem,
} from '../types';

interface DataContextValue {
  destinations: Destination[];
  culturalItems: CulturalItem[];
  umkmItems: UmkmItem[];
  reports: InfrastructureReport[];
  dataSource: 'supabase' | 'demo';
  loading: boolean;
  refresh: () => Promise<void>;
  submitReport: (
    payload: Omit<InfrastructureReport, 'id' | 'ticket_code' | 'status' | 'admin_note' | 'created_at'>
  ) => Promise<InfrastructureReport>;
  changeReportStatus: (id: string, status: ReportStatus, adminNote: string) => Promise<void>;
  addDestination: (payload: Omit<Destination, 'id' | 'created_at'>) => Promise<void>;
  removeDestination: (id: string) => Promise<void>;
  addUmkm: (payload: Omit<UmkmItem, 'id' | 'created_at'>) => Promise<void>;
  addCulture: (payload: Omit<CulturalItem, 'id' | 'created_at'>) => Promise<void>;
  resetDemo: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [culturalItems, setCulturalItems] = useState<CulturalItem[]>([]);
  const [umkmItems, setUmkmItems] = useState<UmkmItem[]>([]);
  const [reports, setReports] = useState<InfrastructureReport[]>([]);
  const [dataSource, setDataSource] = useState<'supabase' | 'demo'>('demo');
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAllData();
      setDestinations(res.destinations);
      setCulturalItems(res.culturalItems);
      setUmkmItems(res.umkmItems);
      setReports(res.reports);
      setDataSource(res.source);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const submitReport = async (
    payload: Omit<InfrastructureReport, 'id' | 'ticket_code' | 'status' | 'admin_note' | 'created_at'>
  ) => {
    const created = await createReport(payload);
    setReports((prev) => [created, ...prev]);
    return created;
  };

  const changeReportStatus = async (id: string, status: ReportStatus, adminNote: string) => {
    const updated = await updateReportStatus(id, status, adminNote);
    setReports((prev) => prev.map((r) => (r.id === id ? updated : r)));
  };

  const addDestination = async (payload: Omit<Destination, 'id' | 'created_at'>) => {
    const created = await createDestination(payload);
    setDestinations((prev) => [created, ...prev]);
  };

  const removeDestination = async (id: string) => {
    await deleteDestination(id);
    setDestinations((prev) => prev.filter((d) => d.id !== id));
  };

  const addUmkm = async (payload: Omit<UmkmItem, 'id' | 'created_at'>) => {
    const created = await createUmkm(payload);
    setUmkmItems((prev) => [created, ...prev]);
  };

  const addCulture = async (payload: Omit<CulturalItem, 'id' | 'created_at'>) => {
    const created = await createCulture(payload);
    setCulturalItems((prev) => [created, ...prev]);
  };

  const resetDemo = async () => {
    resetDemoData();
    await refresh();
  };

  return (
    <DataContext.Provider
      value={{
        destinations,
        culturalItems,
        umkmItems,
        reports,
        dataSource,
        loading,
        refresh,
        submitReport,
        changeReportStatus,
        addDestination,
        removeDestination,
        addUmkm,
        addCulture,
        resetDemo,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useAppData harus digunakan di dalam DataProvider');
  return ctx;
}
