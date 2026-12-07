import React from 'react';
import { X } from 'lucide-react';
import styles from './VideoModal.module.sass';

const VideoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div onClick={onClose} className={styles.modalBackdrop}>
      <div onClick={(e) => e.stopPropagation()} className={styles.modalCard}>
        <div className={styles.modalTop}>
          <span className={styles.modalTitle}>How Does Atom Work? (02:05)</span>
          <button type="button" onClick={onClose} className={styles.modalClose}>
            <X size={20} />
          </button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.modalHeading}>
            How Does <span className={styles.modalAccent}>Atom</span> Work?
          </div>
          <p className={styles.modalText}>
            Launch a naming contest, explore curated domains with matching URLs
            and complimentary logos, or run an agency-guided managed contest with
            audience testing and trademark screening.
          </p>
          <div className={styles.modalActions}>
            <button type="button" onClick={onClose} className={styles.modalBtn}>
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;