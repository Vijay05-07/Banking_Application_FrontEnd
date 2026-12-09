import { motion, type Variants } from "motion/react";
import styles from "../../pages/customer/transfers/TransferPage.module.css";
import { Wallet, Users, ArrowLeftRight } from "lucide-react";

const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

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

const recentTransfers = [
  {
    id: "TXN10001",
    name: "Rahul Kumar",
    accountNumber: "4521",
    date: "04 Dec 2026",
    amount: 5000,
    status: "Completed",
    initials: "RK",
  },
  {
    id: "TXN10002",
    name: "Priya Sharma",
    accountNumber: "7832",
    date: "03 Dec 2026",
    amount: 2500,
    status: "Pending",
    initials: "PS",
  },
  {
    id: "TXN10003",
    name: "Arun Kumar",
    accountNumber: "2194",
    date: "02 Dec 2026",
    amount: 1000,
    status: "Failed",
    initials: "AK",
  },
];
const TransferSummary = () => {
  return (
    <motion.section
      className={styles.summaryGrid}
      variants={stagger}
      initial="hidden"
      animate="visible"
    >
      <motion.article className={styles.summaryCard} variants={reveal}>
        <div className={styles.summaryTop}>
          <div className={`${styles.summaryIcon} ${styles.blue}`}>
            <Wallet size={21} />
          </div>
          <span className={styles.summaryTag}>My accounts</span>
        </div>
        <p className={styles.summaryTitle}>Available Accounts</p>
        <h2 className={styles.summaryValue}>Select Account</h2>
        <p className={styles.summaryDescription}>
          Choose an account to transfer from
        </p>
      </motion.article>

      <motion.article className={styles.summaryCard} variants={reveal}>
        <div className={styles.summaryTop}>
          <div className={`${styles.summaryIcon} ${styles.green}`}>
            <Users size={21} />
          </div>
        </div>
        <p className={styles.summaryTitle}>Saved Beneficiaries</p>
        <h2 className={styles.summaryValue}>{beneficiaries.length}</h2>
        <p className={styles.summaryDescription}>Frequently used recipients</p>
      </motion.article>

      <motion.article className={styles.summaryCard} variants={reveal}>
        <div className={styles.summaryTop}>
          <div className={`${styles.summaryIcon} ${styles.purple}`}>
            <ArrowLeftRight size={21} />
          </div>
        </div>
        <p className={styles.summaryTitle}>Recent Transfers</p>
        <h2 className={styles.summaryValue}>{recentTransfers.length}</h2>
        <p className={styles.summaryDescription}>Latest transfer records</p>
      </motion.article>
    </motion.section>
  );
};

export default TransferSummary;
