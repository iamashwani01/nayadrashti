import React, { useState } from 'react';
import styles from './storieModel.module.css';
import { X } from 'lucide-react';
import { marked } from 'marked';

const StorieModel = ({ title, content, image, video, images = [], workflow, onClose }) => {
  const [zoomedImage, setZoomedImage] = useState(null);
  const htmlContent = marked(content); // Convert markdown to HTML

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button onClick={onClose} className={styles.closeBtn}>
            <X size={24} />
          </button>
        </div>

        {image && <img src={image} alt={title} className={styles.image} />}

       

        {/* Extra Images */}
        {images.length > 0 && (
  <div className={styles.gallerySection}>
    <h3 className={styles.galleryTitle}>Project Screenshots</h3>
    <div className={styles.gallery}>
      {images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt={`Screenshot ${idx + 1}`}
          className={styles.thumbnail}
          onClick={() => setZoomedImage(img)}
        />
      ))}
    </div>
  </div>
)}


        {/* Zoomed Image Modal */}
        {zoomedImage && (
          <div className={styles.zoomOverlay} onClick={() => setZoomedImage(null)}>
            <img src={zoomedImage} alt="Zoomed" className={styles.zoomedImage} />
          </div>
        )}

        {/* Workflow Section */}
        {workflow && (
          <div className={styles.workflow}>
            <h3>{workflow.title}</h3>
            <ul>
              {workflow.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
          </div>
        )}
         <div
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        {/* Video Section (at the bottom) */}
        {video && (
          <div className={styles.videoWrapper}>
            <h3>Demo Video</h3>
            <video className={styles.video} controls>
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>
    </div>
  );
};

export default StorieModel;
