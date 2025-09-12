import React from 'react';
import { Button } from 'react-bootstrap';
import { RotateCcw } from 'lucide-react';

const PriceRefreshButton = ({ onRefresh, loading, lastUpdated, size = 'sm' }) => {
  return (
    <div className="d-flex align-items-center gap-2">
      <Button 
        variant="outline-secondary" 
        size={size}
        onClick={onRefresh}
        disabled={loading}
        className="d-flex align-items-center gap-1"
        style={{ 
          borderColor: '#666', 
          color: '#8a939b',
          fontSize: '11px',
          padding: '2px 8px'
        }}
      >
        <RotateCcw 
          size={12} 
          className={loading ? 'rotating' : ''} 
        />
        {loading ? 'Updating...' : 'Refresh'}
      </Button>
      {lastUpdated && (
        <small style={{ fontSize: '10px', color: '#666' }}>
          Last: {lastUpdated.toLocaleTimeString()}
        </small>
      )}
      <style jsx>{`
        .rotating {
          animation: rotate 1s linear infinite;
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default PriceRefreshButton;