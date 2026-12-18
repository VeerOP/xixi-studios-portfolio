import React, { useState } from 'react';
import { BTS_FRAMES, ONE_SHOOT_OUTPUTS, PROCESS_STEPS } from '../../data/studio';
import { assetUrl } from '../../utils/assetUrl';
import { ResponsiveImage } from '../ResponsiveImage';
import styles from './Studio.module.css';

export const Studio: React.FC = () => {
  const [sliceIdx, setSliceIdx] = useState(0);
  const currentSlice = ONE_SHOOT_OUTPUTS[sliceIdx];

  return (
    <section id="studio" className={styles.section} aria-label="Studio, Process and Behind the Scenes">
      <div className="container">
        {/* ONE SHOOT. MULTIPLE STORIES. */}
        <div className={styles.oneShoot}>
          <div>
            <span className="t-meta" style={{ color: 'var(--accent)', display: 'block', marginBottom: '0.6rem' }}>
              Why XIXI
            </span>
            <h2 className="t-display-lg" style={{ margin: '0 0 1rem' }}>
              One shoot.
              <br />
              <span className="t-serif-italic">Multiple stories.</span>
            </h2>
            <p className="t-body" style={{ color: 'var(--ink-muted)', maxWidth: '42ch', margin: 0 }}>
              We plan every production day so a single shoot yields your hero reel, look stills,
              behind-the-scenes clips and story formats together.
            </p>

            <div className={styles.tabs} role="tablist" aria-label="Single shoot deliverables">
              {ONE_SHOOT_OUTPUTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === sliceIdx}
                  className={`${styles.tabBtn} ${idx === sliceIdx ? styles.tabActive : ''}`}
                  onClick={() => setSliceIdx(idx)}
                >
                  <span className={styles.tabLabel}>{item.label}</span>
                  <span className={styles.tabFormat}>{item.format}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.stage} role="tabpanel">
            <div className={styles.stageMedia}>
              {currentSlice.isVideo && currentSlice.videoSrc ? (
                <video
                  key={currentSlice.id}
                  className={styles.stageMediaVideo}
                  src={assetUrl(currentSlice.videoSrc)}
                  poster={currentSlice.posterSrc ? assetUrl(currentSlice.posterSrc) : undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <ResponsiveImage id={currentSlice.imageId} alt={currentSlice.alt} sizes="440px" />
              )}
            </div>
            <p className={styles.stageCaption}>{currentSlice.caption}</p>
          </div>
        </div>

        {/* STUDIO & BEHIND THE SCENES */}
        <div className={styles.studioBlock}>
          <div>
            <span className="t-meta" style={{ color: 'var(--accent)', display: 'block', marginBottom: '0.6rem' }}>
              The Studio · Mumbai
            </span>
            <p className={`${styles.studioIntro} t-display-md`}>
              We’re XIXI, an independent creative studio based in Mumbai. We work directly with
              brands to shoot, edit and shape how they show up online.
            </p>
          </div>

          <div className={styles.processRow}>
            {PROCESS_STEPS.map((st) => (
              <div key={st.number}>
                <span className={styles.stepNum}>{st.number}</span>
                <h3 className={styles.stepTitle}>{st.title}</h3>
                <p className={styles.stepNote}>{st.note}</p>
              </div>
            ))}
          </div>

          <div>
            <span className="t-meta" style={{ color: 'var(--ink-muted)' }}>
              On Set · Behind the Scenes
            </span>
            <div className={styles.btsGrid}>
              {BTS_FRAMES.map((frame) => (
                <figure key={frame.id} className={styles.btsCard} style={{ margin: 0 }}>
                  <div className={styles.btsMedia}>
                    <ResponsiveImage id={frame.id} alt={frame.alt} sizes="(min-width: 900px) 30vw, 92vw" />
                  </div>
                  <figcaption className={styles.btsMeta}>
                    <span className="t-meta" style={{ color: 'var(--accent)' }}>{frame.time}</span>
                    <span>{frame.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
