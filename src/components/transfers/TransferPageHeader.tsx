import { motion, type Variants } from "motion/react";
import styles from "../../pages/customer/transfers/TransferPage.module.css";
import { Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};
const transferPageHeader = () => {
  return (
    <motion.section
      className={styles.pageHeader}
      variants={reveal}
      initial="hidden"
      animate="visible"
    >
      <div>
        <p className={styles.headerLabel}>MONEY MANAGEMENT</p>
        <h1>Transfers</h1>
        <p className={styles.headerDescription}>
          Send money securely to your accounts and beneficiaries.
        </p>
      </div>

      <div className={styles.headerActions}>
        <Link to="/transactions" className={styles.historyButton}>
          <Clock3 size={17} />
          Transfer History
        </Link>
      </div>
    </motion.section>
  );
};

export default transferPageHeader;
