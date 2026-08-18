import { useState, useEffect, useCallback } from 'react';
import { ReportFilterState } from '../types/report.types';
import { ReportService } from '../services/ReportService';

export const useReportData = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [filters, setFilters] = useState<ReportFilterState>({
    preset: 'este_mes',
    startDate: '2026-08-01',
    endDate: '2026-08-31',
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    const result = await ReportService.getFullReportData();
    setData(result);
    setLoading(false);
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    loading,
    data,
    filters,
    setFilters,
    refresh: loadData,
  };
};