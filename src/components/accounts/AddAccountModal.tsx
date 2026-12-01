import { useState } from "react";
import { X } from "lucide-react";
import styles from "./AddAccountModal.module.css";

interface AddAccountModalProps {
  onClose: () => void;
  onCreate: (accountType: string, currency: string) => Promise<void>;
}

const AddAccountModal = ({ onClose, onCreate }: AddAccountModalProps) => {
  const [accountType, setAccountType] = useState("SAVINGS");
  const currency = "INR";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);

      await onCreate(accountType, currency);

      onClose();
    } catch {
      setError("Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-account-title"
      >
        <div className={styles.header}>
          <div>
            <h2 id="add-account-title">Open New Account</h2>
            <p>Choose your account type.</p>
          </div>

          <button type="button" onClick={onClose} disabled={loading}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="accountType">Account Type</label>
          <select
            id="accountType"
            value={accountType}
            onChange={(event) => setAccountType(event.target.value)}
          >
            <option value="SAVINGS">Savings Account</option>
            <option value="CURRENT">Current Account</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="currency">Currency</label>
          <input id="currency" value="INR - Indian Rupee (₹)" disabled />
        </div>

        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}

        <div className={styles.actions}>
          <button type="button" onClick={onClose} disabled={loading}>
            Cancel
          </button>

          <button type="button" onClick={handleSubmit} disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAccountModal;
