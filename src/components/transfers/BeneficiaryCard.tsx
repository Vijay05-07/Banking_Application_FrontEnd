import styles from "../../pages/customer/transfers/TransferPage.module.css";
import { ArrowRight } from "lucide-react";

const beneficiaries = [
  {
    id: "1",
    name: "Rahul Kumar",
    accountNumber: "4521",
    bankName: "OrvexaBank",
    initials: "RK",
    color: "blue",
  },
  {
    id: "2",
    name: "Priya Sharma",
    accountNumber: "7832",
    bankName: "HDFC Bank",
    initials: "PS",
    color: "purple",
  },
  {
    id: "3",
    name: "Arun Kumar",
    accountNumber: "2194",
    bankName: "ICICI Bank",
    initials: "AK",
    color: "green",
  },
];

const BeneficiaryCard = () => {
  return (
    <div className={styles.beneficiaryList}>
      {beneficiaries.map((beneficiary) => (
        <div className={styles.beneficiaryItem} key={beneficiary.id}>
          <div className={`${styles.avatar} ${styles[beneficiary.color]}`}>
            {beneficiary.initials}
          </div>

          <div className={styles.beneficiaryInfo}>
            <h3>{beneficiary.name}</h3>
            <p>•••• {beneficiary.accountNumber}</p>
            <span>{beneficiary.bankName}</span>
          </div>

          <button
            type="button"
            className={styles.quickTransferButton}
            aria-label={`Transfer to ${beneficiary.name}`}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default BeneficiaryCard;
