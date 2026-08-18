import { useState, useEffect } from 'react';
import { SystemSettings } from '../types/settings.types';
import { SettingsService } from '../services/SettingsService';

export function useSettings() {
  const [settings, setSettings] = useState<SystemSettings>(() => SettingsService.getSettings());
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loaded = SettingsService.getSettings();
    setSettings(loaded);
  }, []);

  const saveSettings = (newSettings: SystemSettings) => {
    setIsSaving(true);
    try {
      const saved = SettingsService.saveSettings(newSettings);
      setSettings(saved);
      return true;
    } catch (error) {
      console.error('Erro ao salvar configurações:', error);
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    settings,
    setSettings,
    saveSettings,
    isSaving
  };
}