'use client';

import { useState } from 'react';
import ProtectedRoute from '@/components/protected-route';
import DashboardLayout from '@/components/dashboard-layout';

interface SystemConfig {
  whisper_model: string;
  max_file_size_mb: number;
  allowed_extensions: string[];
  access_token_expire_minutes: number;
}

export default function SettingsPage() {
  const [config, setConfig] = useState<SystemConfig>({
    whisper_model: 'base',
    max_file_size_mb: 100,
    allowed_extensions: ['mp3', 'mp4', 'wav', 'm4a', 'ogg', 'flac', 'webm'],
    access_token_expire_minutes: 1440,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would save to backend
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleModelChange = (model: string) => {
    setConfig({ ...config, whisper_model: model });
  };

  const whisperModels = [
    { value: 'tiny', label: 'Tiny', description: 'Fastest, lowest accuracy' },
    { value: 'base', label: 'Base', description: 'Balanced speed and accuracy' },
    { value: 'small', label: 'Small', description: 'Good accuracy, moderate speed' },
    { value: 'medium', label: 'Medium', description: 'High accuracy, slower' },
    { value: 'large', label: 'Large', description: 'Best accuracy, slowest' },
  ];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
            <p className="text-gray-600 mt-1">Configure system-wide settings and preferences</p>
          </div>

          {saved && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              Settings saved successfully!
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6 space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Whisper Model</h2>
                <div className="space-y-3">
                  {whisperModels.map((model) => (
                    <label
                      key={model.value}
                      className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${
                        config.whisper_model === model.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="whisper_model"
                        value={model.value}
                        checked={config.whisper_model === model.value}
                        onChange={(e) => handleModelChange(e.target.value)}
                        className="mt-1"
                      />
                      <div className="ml-3">
                        <div className="font-medium text-gray-900">{model.label}</div>
                        <div className="text-sm text-gray-600">{model.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-sm text-gray-500">
                  Note: Changing the model requires restarting the backend service
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Upload Settings</h2>

              <div>
                <label
                  htmlFor="max_file_size"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Maximum File Size (MB)
                </label>
                <input
                  type="number"
                  id="max_file_size"
                  value={config.max_file_size_mb}
                  onChange={(e) =>
                    setConfig({ ...config, max_file_size_mb: parseInt(e.target.value) })
                  }
                  min="1"
                  max="1000"
                  className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Maximum size for audio file uploads
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Allowed File Extensions
                </label>
                <div className="flex flex-wrap gap-2">
                  {config.allowed_extensions.map((ext) => (
                    <span
                      key={ext}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      .{ext}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Supported audio file formats for transcription
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Security Settings</h2>

              <div>
                <label
                  htmlFor="token_expire"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Access Token Expiration (minutes)
                </label>
                <input
                  type="number"
                  id="token_expire"
                  value={config.access_token_expire_minutes}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      access_token_expire_minutes: parseInt(e.target.value),
                    })
                  }
                  min="30"
                  max="43200"
                  className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="mt-1 text-sm text-gray-500">
                  How long JWT tokens remain valid (default: 1440 = 24 hours)
                </p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">System Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-500">Backend Version</div>
                  <div className="text-lg font-medium text-gray-900">0.1.0</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Database</div>
                  <div className="text-lg font-medium text-gray-900">SQLite</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Current Model</div>
                  <div className="text-lg font-medium text-gray-900">
                    {config.whisper_model}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">API Status</div>
                  <div className="text-lg font-medium text-green-600">Healthy</div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Save Settings
              </button>
            </div>
          </form>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-medium text-yellow-900 mb-2">Note</h3>
            <p className="text-sm text-yellow-800">
              Settings are currently displayed as examples. In production, these would be
              loaded from and saved to the backend configuration. Some settings may require
              restarting the backend service to take effect.
            </p>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
