import { FiFileText, FiExternalLink } from 'react-icons/fi';
import ScrollReveal from './ScrollReveal';

const publication = {
  title: 'Bank Fraud Detection System using Spark MLlib',
  venue: 'Published at an International Conference',
  abstract:
    'This work presents a scalable approach to detecting fraudulent banking transactions using Apache Spark and Spark MLlib. We address the severe class imbalance inherent in financial fraud data with SMOTE, and benchmark ensemble models — Random Forest and XGBoost — evaluated on precision, recall, F1-score, and AUC-ROC. The pipeline is designed to scale across large transaction volumes while maintaining strong detection performance.',
  // TODO: add the DOI / conference proceedings link once available
  link: '',
};

export default function Research() {
  return (
    <section id="research" className="relative scroll-mt-20">
      <div className="section-container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">Research &amp; Publications</h2>
            <p className="mt-3 text-fg-soft">Peer-reviewed work presented on an international stage.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <article className="card mx-auto max-w-3xl overflow-hidden p-7 sm:p-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent/10 text-2xl text-accent">
                <FiFileText />
              </span>
              <div className="flex-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {publication.venue}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-fg sm:text-2xl">
                  {publication.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-fg-soft sm:text-base">
                  {publication.abstract}
                </p>

                <div className="mt-6">
                  {publication.link ? (
                    <a href={publication.link} target="_blank" rel="noreferrer" className="btn-secondary">
                      Read the paper <FiExternalLink />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-5 py-2.5 text-sm text-fg-muted">
                      DOI / conference link coming soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
