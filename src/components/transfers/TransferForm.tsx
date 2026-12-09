import { useState, type FormEvent } from "react";
import { ArrowRight, ShieldCheck, UserRound, Wallet } from "lucide-react";

interface TransferAccount {
  accountNumber: string;
  accountType: string;
  balance: number;
  currency: string;
}

export interface TransferFormValues {
  fromAccountNumber: string;
  recipientAccountNumber: string;
  amount: number;
  description: string;
}

interface TransferFormProps {
  accounts: TransferAccount[];
  styles: Record<string, string>;
  onReview: (values: TransferFormValues) => void;
}

const TransferForm = ({ accounts, styles, onReview }: TransferFormProps) => {
  const [fromAccountNumber, setFromAccountNumber] = useState("");
  const [recipientAccountNumber, setRecipientAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (
      !fromAccountNumber ||
      !recipientAccountNumber.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0 ||
      fromAccountNumber === recipientAccountNumber.trim()
    ) {
      return;
    }

    onReview({
      fromAccountNumber,
      recipientAccountNumber: recipientAccountNumber.trim(),
      amount: numericAmount,
      description: description.trim(),
    });
  };

  return (
    <form className={styles.transferForm} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="fromAccount">From Account</label>

        <div className={styles.inputWrapper}>
          <Wallet size={18} />

          <select
            id="fromAccount"
            value={fromAccountNumber}
            onChange={(event) => setFromAccountNumber(event.target.value)}
            required
            disabled={accounts.length === 0}
          >
            <option value="">
              {accounts.length === 0
                ? "No accounts available"
                : "Select your account"}
            </option>

            {accounts.map((account) => (
              <option key={account.accountNumber} value={account.accountNumber}>
                {account.accountType} - ****
                {account.accountNumber.slice(-4)} ({account.currency}{" "}
                {account.balance.toLocaleString("en-IN")})
              </option>
            ))}
          </select>
        </div>

        <span className={styles.fieldHint}>
          Select the account from which you want to send money.
        </span>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="recipientAccount">Recipient Account Number</label>

        <div className={styles.inputWrapper}>
          <UserRound size={18} />

          <input
            id="recipientAccount"
            type="text"
            value={recipientAccountNumber}
            onChange={(event) => setRecipientAccountNumber(event.target.value)}
            placeholder="Enter recipient account number"
            required
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="transferAmount">Transfer Amount</label>

        <div className={styles.amountInputWrapper}>
          <span>₹</span>

          <input
            id="transferAmount"
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0.00"
            required
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="remarks">
          Description <span>(Optional)</span>
        </label>

        <textarea
          id="remarks"
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Enter transfer remarks"
        />
      </div>

      <div className={styles.transferNotice}>
        <ShieldCheck size={18} />
        <p>
          Please verify the recipient details before confirming your transfer.
        </p>
      </div>

      <button type="submit" className={styles.reviewButton}>
        Review Transfer
        <ArrowRight size={17} />
      </button>
    </form>
  );
};

export default TransferForm;
