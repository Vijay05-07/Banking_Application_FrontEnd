import { motion, type Variants } from "motion/react";
import styles from "../../pages/customer/transfers/TransferPage.module.css";
import { Link } from "react-router-dom";

import { ArrowRight, CheckCircle2, ArrowUpRight, Clock3 } from "lucide-react";

const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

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

const formatAmount = (amount: number) =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const RecentTransfers = () => {
  return (
    <>
      <motion.section
        className={styles.recentSection}
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className={styles.recentCard}>
          <div className={styles.cardHeader}>
            <div>
              <h2>Recent Transfers</h2>
              <p>Keep track of your recent money transfers.</p>
            </div>

            <Link to="/transactions" className={styles.viewAllLink}>
              View All
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className={styles.transferTableWrapper}>
            <table className={styles.transferTable}>
              <thead>
                <tr>
                  <th>Recipient</th>
                  <th>Transaction ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {recentTransfers.map((transfer) => (
                  <tr key={transfer.id}>
                    <td>
                      <div className={styles.recipientCell}>
                        <div className={styles.tableAvatar}>
                          {transfer.initials}
                        </div>
                        <div>
                          <strong>{transfer.name}</strong>
                          <span>•••• {transfer.accountNumber}</span>
                        </div>
                      </div>
                    </td>

                    <td className={styles.transactionId}>{transfer.id}</td>

                    <td className={styles.dateCell}>{transfer.date}</td>

                    <td className={styles.amountCell}>
                      {formatAmount(transfer.amount)}
                    </td>

                    <td>
                      <span
                        className={`${styles.statusBadge} ${
                          transfer.status === "Completed"
                            ? styles.completed
                            : transfer.status === "Pending"
                              ? styles.pending
                              : styles.failed
                        }`}
                      >
                        {transfer.status === "Completed" ? (
                          <CheckCircle2 size={13} />
                        ) : transfer.status === "Pending" ? (
                          <Clock3 size={13} />
                        ) : (
                          <ArrowUpRight size={13} />
                        )}
                        {transfer.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className={styles.detailsButton}
                        aria-label={`View ${transfer.id}`}
                      >
                        <ArrowRight size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.mobileTransferList}>
            {recentTransfers.map((transfer) => (
              <div className={styles.mobileTransferItem} key={transfer.id}>
                <div className={styles.mobileTransferTop}>
                  <div className={styles.recipientCell}>
                    <div className={styles.tableAvatar}>
                      {transfer.initials}
                    </div>
                    <div>
                      <strong>{transfer.name}</strong>
                      <span>•••• {transfer.accountNumber}</span>
                    </div>
                  </div>
                  <strong>{formatAmount(transfer.amount)}</strong>
                </div>
                <div className={styles.mobileTransferBottom}>
                  <span>{transfer.date}</span>
                  <span
                    className={`${styles.statusBadge} ${
                      transfer.status === "Completed"
                        ? styles.completed
                        : transfer.status === "Pending"
                          ? styles.pending
                          : styles.failed
                    }`}
                  >
                    {transfer.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default RecentTransfers;
