import React, { useEffect } from 'react';
import { useSweets } from '../../hooks/useSweets';
import SweetCard from './SweetCard';
import './Sweets.css';

const SweetsList: React.FC = () => {
  const { sweets, loading, error, fetchSweets } = useSweets();

  useEffect(() => {
    fetchSweets();
  }, []);

  if (loading) return <div className="loading">Loading sweets...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="sweets-list">
      {sweets.length === 0 ? (
        <p>No sweets available</p>
      ) : (
        <div className="sweets-grid">
          {sweets.map(sweet => (
            <SweetCard key={sweet.id} sweet={sweet} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SweetsList;
