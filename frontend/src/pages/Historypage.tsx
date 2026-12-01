import React, { useEffect, useState } from 'react';
import api from '../services/api';

interface HistoryItem {
  id?: number;
  drug_name?: string;
  food_name?: string;
  drug?: string;
  food?: string;
  predicted_outcome?: string;
  risk_score?: number;
  created_at?: string;
}

const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await api.get('/api/history');
        const data = response.data;
        setHistory(Array.isArray(data) ? data : data?.results || []);
      } catch {
        setError('Unable to load history.');
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-2">
        Prediction History
      </h1>

      <p className="text-sm mb-6">
        Previous drug and food analysis results.
      </p>

      {loading && <p>Loading history...</p>}

      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && history.length === 0 && (
        <p>No history records found.</p>
      )}

      <div className="space-y-4">
        {history.map((item, index) => (
          <div
            key={item.id ?? index}
            className="glass-card p-5 rounded-xl border border-surface-border"
          >
            <p><strong>Drug:</strong> {item.drug_name || item.drug || '-'}</p>
            <p><strong>Food:</strong> {item.food_name || item.food || '-'}</p>
            <p><strong>Prediction:</strong> {item.predicted_outcome || '-'}</p>
            <p><strong>Risk Score:</strong> {item.risk_score ?? '-'}</p>
            <p><strong>Date:</strong> {item.created_at || '-'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPage;