import { PageTitle } from '../components';

const talks = [
  ['2025', 'High-order exponential integrators for semilinear subdiffusion equations with rough initial data', 'Conference on Mathematics of Wave Phenomena 2025 · Germany · February 24–28'],
  ['2024', 'Optimal convergence of the arbitrary Lagrangian–Eulerian interface tracking method for two-phase Navier–Stokes flow', 'SciCADE 2024 · Singapore · July 15–19'],
  ['2023', 'Analysis of fully discrete finite element methods for 2D Navier–Stokes equations with critical initial data', 'The Second HKSIAM Biennial Meeting · Hong Kong · August 28–September 1'],
  ['2023', 'High-order exponential integrators for semilinear parabolic equations with nonsmooth initial data', 'ICIAM 2023 · Japan · August 20–25'],
];

export default function Activities() {
  return (
    <>
      <PageTitle
        eyebrow="Academic activities"
        title="Conferences & Talks"
        intro="Academic activities in numerical analysis and scientific computing."
      />

      <div className="content shell activities-content">
        <section className="activity-section">
          <h2>Conference Organization</h2>
          <div className="organization-list">
            <article className="conference-item">
              <h3>
                <a href="https://scicade.org/minisymposia" target="_blank" rel="noreferrer">
                  SciCADE 2026 — Mini-Symposium MS26: Recent advances in numerical approaches for geometric partial differential equations and interfacial dynamics
                </a>
              </h3>
              <p><strong>Organizer</strong> · June 29–July 3, 2026</p>
            </article>

            <article className="conference-item">
              <h3>
                <a href="https://www.math.hkbu.edu.hk/events/schaback80" target="_blank" rel="noreferrer">
                  Conference on Modern Kernel Methods and Applications
                </a>
              </h3>
              <p className="conference-detail">On the Occasion of Robert Schaback’s 80th Birthday</p>
              <p><strong>Organizer</strong> · January 5–9, 2026 · Hong Kong Baptist University</p>
            </article>
          </div>
        </section>

        <section className="activity-section talk-section">
          <h2>International Academic Talks</h2>
          <div className="timeline">
            {talks.map((talk) => (
              <article className="timeline-item" key={talk[1]}>
                <time>{talk[0]}</time>
                <div>
                  <h3>{talk[1]}</h3>
                  <p>{talk[2]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
