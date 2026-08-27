import { PageTitle } from '../components';

const directions = [
  ['Structure-Preserving Methods', 'Discretizations that preserve mass, energy, and dissipation laws in nonlinear PDEs.'],
  ['Low-Regularity Methods', 'Stable numerical methods for PDEs with rough data and weak regularity.'],
  ['Finite Element & Moving Interface Methods', 'Finite element and ALE methods for incompressible flow and evolving interfaces.'],
  ['Meshfree & Kernel Methods', 'Flexible meshfree and kernel approximation methods for scientific computing.'],
];

const researchProjects = [
  ['Long-time structure-preserving numerical methods and analysis for the incompressible Navier–Stokes equations', 'National Natural Science Foundation of China, Young Scientists Fund (Category C)', 'RMB 300,000', 'Principal Investigator', '2027–2029'],
  ['High-order ALE interface tracking methods for two-phase flows and their application to bubble drag reduction', 'Guangdong Basic and Applied Basic Research Foundation', 'RMB 100,000', 'Principal Investigator', '2026–2028'],
  ['Conference on Modern Kernel Methods and Applications', 'Hong Kong Baptist University, International Activities Programme', 'HK$100,000', 'Principal Investigator', '2025–2026'],
  ['High-accuracy numerical methods for viscous shallow water equations', 'National Natural Science Foundation of China, General Program', 'RMB 510,000', 'Participant', '2021–2024'],
];

export default function Research(){return <><PageTitle eyebrow="Research" title="Research" intro="My research concerns numerical analysis and scientific computing for partial differential equations."/><div className="content shell"><section className="research-topics"><p className="eyebrow">Research topics</p><h2>Research Topics</h2><div className="topic-grid">{directions.map(([title,text])=><article className="direction" key={title}><div className="direction-copy"><h3>{title}</h3><p>{text}</p></div></article>)}</div></section><section className="projects research-projects"><p className="eyebrow">Research projects</p><h2>Research Projects</h2>{researchProjects.map(([title,sponsor,amount,role,period])=><article className="project" key={title}><h3>{title}</h3><dl><dt>Sponsor</dt><dd>{sponsor}</dd><dt>Funding</dt><dd>{amount}</dd><dt>Role</dt><dd>{role}</dd><dt>Period</dt><dd>{period}</dd></dl></article>)}</section></div></>}
