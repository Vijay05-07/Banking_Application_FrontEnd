import { motion, type Variants } from "motion/react";
import styles from "../../pages/customer/transfers/TransferPage.module.css";
import { Plus, ArrowRight } from "lucide-react";
import BeneficiaryCard from "./BeneficiaryCard";

const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};
const BeneficiarySection = () => {
  return (
    <motion.article className={styles.beneficiaryCard} variants={reveal}>
      <div className={styles.cardHeader}>
        <div>
          <h2>Saved Beneficiaries</h2>
          <p>Your frequently used recipients.</p>
        </div>

        <button
          type="button"
          className={styles.addButton}
          aria-label="Add beneficiary"
        >
          <Plus size={18} />
        </button>
      </div>

      <BeneficiaryCard />

      <button type="button" className={styles.viewBeneficiariesButton}>
        View All Beneficiaries
        <ArrowRight size={15} />
      </button>
    </motion.article>
  );
};

export default BeneficiarySection;
