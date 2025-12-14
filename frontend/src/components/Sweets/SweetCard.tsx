import React, { useState } from 'react';
import { Sweet } from '../../context/SweetsContext';
import { useAuth } from '../../hooks/useAuth';
import { useSweets } from '../../hooks/useSweets';
import './Sweets.css';

interface SweetCardProps {
  sweet: Sweet;
}

const SweetCard: React.FC<SweetCardProps> = ({ sweet }) => {
  const { user } = useAuth();
  const { purchaseSweet, deleteSweet, restockSweet } = useSweets();
  const [quantity, setQuantity] = useState(1);
  const [isRestocking, setIsRestocking] = useState(false);
  const [restockAmount, setRestockAmount] = useState('');

  const handlePurchase = async () => {
    try {
      await purchaseSweet(sweet.id, quantity);
      setQuantity(1);
      alert('Purchase successful!');
    } catch (error: any) {
      alert(error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      try {
        await deleteSweet(sweet.id);
      } catch (error: any) {
        alert(error);
      }
    }
  };

  const handleRestock = async () => {
    try {
      await restockSweet(sweet.id, parseInt(restockAmount));
      setIsRestocking(false);
      setRestockAmount('');
      alert('Restock successful!');
    } catch (error: any) {
      alert(error);
    }
  };

  const canPurchase = sweet.quantity > 0;

  return (
    <div className="sweet-card">
      <div className="sweet-header">
        <h3>{sweet.name}</h3>
        <span className="category-badge">{sweet.category}</span>
      </div>
      <p className="description">{sweet.description || 'No description'}</p>
      <div className="sweet-details">
        <div className="price">${sweet.price.toFixed(2)}</div>
        <div className={`stock ${sweet.quantity > 0 ? 'in-stock' : 'out-of-stock'}`}>
          {sweet.quantity > 0 ? `${sweet.quantity} in stock` : 'Out of stock'}
        </div>
      </div>
      
      <div className="sweet-actions">
        {canPurchase && (
          <>
            <input
              type="number"
              min="1"
              max={sweet.quantity}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              disabled={!canPurchase}
            />
            <button onClick={handlePurchase} disabled={!canPurchase}>
              Purchase
            </button>
          </>
        )}
      </div>

      {user?.is_admin && (
        <div className="admin-actions">
          {!isRestocking ? (
            <button onClick={() => setIsRestocking(true)} className="restock-btn">
              Restock
            </button>
          ) : (
            <div className="restock-input">
              <input
                type="number"
                min="1"
                value={restockAmount}
                onChange={(e) => setRestockAmount(e.target.value)}
                placeholder="Quantity"
              />
              <button onClick={handleRestock}>Confirm</button>
              <button onClick={() => setIsRestocking(false)}>Cancel</button>
            </div>
          )}
          <button onClick={handleDelete} className="delete-btn">
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default SweetCard;
