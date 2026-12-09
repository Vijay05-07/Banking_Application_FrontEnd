import { Banknote, ShieldCheck } from "lucide-react";

import { motion, MotionConfig, type Variants } from "motion/react";

import styles from "./TransferPage.module.css";
import TransfersForm, {
  type TransferFormValues,
} from "../../../components/transfers/TransferForm";
import TransferPageHeader from "../../../components/transfers/TransferPageHeader";
import TransferSummary from "../../../components/transfers/TransferSummary";
import BeneficiarySection from "../../../components/transfers/BeneficiarySection";
import RecentTransfers from "../../../components/transfers/RecentTransfers";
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

const TransfersPage = () => {
  const handleReviewTransfer = (values: TransferFormValues) => {
    console.log("Transfer details:", values);
  };
  return (
    <MotionConfig reducedMotion="user">
      <main className={styles.transfersPage}>
        <TransferPageHeader />
        l
        <TransferSummary />
        <motion.section
          className={styles.mainGrid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <TransfersForm
            accounts={[]}
            styles={styles}
            onReview={handleReviewTransfer}
          />
          <BeneficiarySection />
        </motion.section>
        <RecentTransfers />
        <motion.section
          className={styles.securityBanner}
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className={styles.securityIcon}>
            <ShieldCheck size={24} />
          </div>
          <div className={styles.securityContent}>
            <h3>Your transfers are protected</h3>
            <p>
              Always verify the recipient account details before completing a
              transaction. Never share your OTP or banking credentials.
            </p>
          </div>
          <div className={styles.securityBadge}>
            <Banknote size={16} />
            Secure Banking
          </div>
        </motion.section>
      </main>
    </MotionConfig>
  );
};

export default TransfersPage;
