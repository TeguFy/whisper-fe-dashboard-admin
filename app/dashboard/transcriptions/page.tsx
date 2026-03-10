'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { apiClient } from '@/lib/api-client';
import type { Transcription } from '@/lib/types';
import { format } from 'date-fns';
import ProtectedRoute from '@/components/protected-route';
import DashboardLayout from '@/components/dashboard-layout';

// Modal component using Portal for proper full-screen backdrop
function Modal({ isOpen, onClose, children }: { 
  isOpen: boolean; 
  onClose: () => void; 
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-fade-in" 
        onClick={onClose}
        aria-hidden="true" 
      />
      <div className="flex min-h-full items-center justify-center p-4">
        {children}
      </div>
    </div>,
    document.body
  );
}

export default function TranscriptionsPage() {
  const [transcriptions, setTranscriptions] = useState<Transcription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTranscription, setSelectedTranscription] = useState<Transcription | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchTranscriptions = async (showRefreshing = false): Promise<void> => {
    try {
      if (showRefreshing) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError('');
      const data = await apiClient.getTranscriptions();
      console.log('Transcriptions response:', data);
      
      if (Array.isArray(data)) {
        setTranscriptions(data);
      } else {
        console.error('Expected array but got:', typeof data, data);
        setTranscriptions([]);
        setError('Invalid response format from server');
      }
    } catch (err: any) {
      console.error('Failed to fetch transcriptions:', err);
      setError(err?.response?.data?.detail || 'Failed to load transcriptions');
      setTranscriptions([]);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTranscriptions();
  }, []);

  const getStatusConfig = (status: Transcription['status']) => {
    switch (status) {
      case 'completed':
        return {
          color: 'bg-green-100 text-green-800 border-green-200',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )
        };
      case 'processing':
        return {
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          icon: (
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          )
        };
      case 'pending':
        return {
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        };
      case 'failed':
        return {
          color: 'bg-red-100 text-red-800 border-red-200',
          icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          icon: null
        };
    }
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold text-gray-900">Transcriptions</h1>
              <p className="text-gray-600 font-medium">
                View and manage all transcription history
              </p>
            </div>
            <button
              onClick={() => fetchTranscriptions(true)}
              disabled={isRefreshing}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 border-2 border-gray-300 hover:border-gray-400 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <svg className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="glass rounded-2xl p-4 border-2 border-red-200 animate-scale-in"
                 style={{ background: 'rgba(254, 242, 242, 0.8)' }}>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-semibold text-red-800 flex-1">{error}</span>
                <button onClick={() => setError('')} className="text-red-600 hover:text-red-800">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Transcriptions Content */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
                <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-cyan-400 rounded-full animate-spin"
                     style={{ animationDirection: 'reverse', animationDuration: '1s' }} />
              </div>
              <p className="text-gray-600 font-medium">Loading transcriptions...</p>
            </div>
          ) : transcriptions.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center border-2 border-dashed border-gray-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-100 to-cyan-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Transcriptions Yet</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Upload audio files through the API to see transcriptions appear here.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {transcriptions.map((transcription, index) => {
                const statusConfig = getStatusConfig(transcription.status);
                return (
                  <div
                    key={transcription.id}
                    className="glass rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 cursor-pointer animate-slide-up"
                    style={{ 
                      animationDelay: `${index * 50}ms`,
                      background: 'rgba(255, 255, 255, 0.8)'
                    }}
                    onClick={() => setSelectedTranscription(transcription)}
                  >
                    <div className="flex flex-col lg:flex-row gap-4">
                      {/* Icon & ID */}
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-bold text-gray-500">#{transcription.id}</span>
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${statusConfig.color}`}>
                              {statusConfig.icon}
                              <span className="capitalize">{transcription.status}</span>
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 truncate mb-2">
                            {transcription.filename}
                          </h3>
                          
                          {/* Metadata */}
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                            {transcription.language && (
                              <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                                </svg>
                                <span className="font-semibold">{transcription.language.toUpperCase()}</span>
                              </div>
                            )}
                            {transcription.duration != null && (
                              <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="font-medium">{transcription.duration.toFixed(1)}s</span>
                              </div>
                            )}
                            <div className="flex items-center gap-1.5">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span className="font-medium">
                                {format(new Date(transcription.created_at), 'MMM d, yyyy HH:mm')}
                              </span>
                            </div>
                          </div>

                          {/* Preview Text */}
                          {transcription.text && transcription.status === 'completed' && (
                            <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                              <p className="text-sm text-gray-700 line-clamp-2">
                                {transcription.text}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="flex items-center lg:items-start">
                        <button
                          className="px-4 py-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-600 font-semibold text-sm border border-purple-200 hover:border-purple-300 transition-all duration-200 flex items-center gap-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTranscription(transcription);
                          }}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          <span>View Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Detail Modal */}
          <Modal isOpen={!!selectedTranscription} onClose={() => setSelectedTranscription(null)}>
            {selectedTranscription && (
              <div 
                className="relative glass rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden animate-scale-in"
                style={{ background: 'rgba(255, 255, 255, 0.95)' }}
                onClick={(e) => e.stopPropagation()}
              >
                
                {/* Header */}
                <div className="sticky top-0 z-10 px-6 py-5 border-b border-gray-200"
                     style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(12px)' }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Transcription Details</h3>
                        <p className="text-sm text-gray-600">ID #{selectedTranscription.id}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedTranscription(null)}
                      className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                  {/* Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="glass rounded-xl p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Filename</p>
                      <p className="text-base font-bold text-gray-900 break-all">
                        {selectedTranscription.filename}
                      </p>
                    </div>
                    <div className="glass rounded-xl p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Status</p>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusConfig(selectedTranscription.status).color}`}>
                        {getStatusConfig(selectedTranscription.status).icon}
                        <span className="capitalize">{selectedTranscription.status}</span>
                      </span>
                    </div>
                    <div className="glass rounded-xl p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Language</p>
                      <p className="text-base font-bold text-gray-900">
                        {selectedTranscription.language ? selectedTranscription.language.toUpperCase() : '-'}
                      </p>
                    </div>
                    <div className="glass rounded-xl p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Duration</p>
                      <p className="text-base font-bold text-gray-900">
                        {selectedTranscription.duration != null
                          ? `${selectedTranscription.duration.toFixed(2)} seconds`
                          : 'N/A'}
                      </p>
                    </div>
                    <div className="glass rounded-xl p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Created At</p>
                      <p className="text-base font-bold text-gray-900">
                        {format(new Date(selectedTranscription.created_at), 'MMM d, yyyy HH:mm:ss')}
                      </p>
                    </div>
                    <div className="glass rounded-xl p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-500 mb-1">Completed At</p>
                      <p className="text-base font-bold text-gray-900">
                        {selectedTranscription.completed_at
                          ? format(new Date(selectedTranscription.completed_at), 'MMM d, yyyy HH:mm:ss')
                          : 'Not completed'}
                      </p>
                    </div>
                  </div>

                  {/* Error Message */}
                  {selectedTranscription.error_message && (
                    <div className="glass rounded-xl p-4 border-2 border-red-200"
                         style={{ background: 'rgba(254, 242, 242, 0.8)' }}>
                      <div className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-red-800 mb-1">Error Message</p>
                          <p className="text-sm text-red-700">{selectedTranscription.error_message}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Transcribed Text */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-gray-700">Transcribed Text</p>
                      {selectedTranscription.text && (
                        <button
                          onClick={() => navigator.clipboard.writeText(selectedTranscription.text!)}
                          className="px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-600 font-semibold text-xs border border-purple-200 hover:border-purple-300 transition-all duration-200 flex items-center gap-1.5"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          <span>Copy</span>
                        </button>
                      )}
                    </div>
                    <div className="glass rounded-xl p-5 border border-gray-200 min-h-[200px] max-h-[400px] overflow-y-auto">
                      <p className="text-base text-gray-900 whitespace-pre-wrap leading-relaxed">
                        {selectedTranscription.text || (
                          <span className="text-gray-400 italic">No text available</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 px-6 py-4 border-t border-gray-200"
                     style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(12px)' }}>
                  <button
                    onClick={() => setSelectedTranscription(null)}
                    className="w-full px-4 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 transition-all duration-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
            </Modal>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
