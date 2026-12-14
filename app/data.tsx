type Publication = { year: number; authors: string; title: string; journal: string; details: string; doi?: string; pdf?: string; arxiv?: string; status?: string; selected?: boolean };

export const publications: Publication[] = [
  {
    year: 2026,
    authors: 'Leevan Ling; Shu Ma; Yizhong Sun',
    title: 'Stable admissible neural classes and convergent physics-informed neural networks',
    journal: 'Preprint',
    details: 'arXiv:2611.24355',
    arxiv: 'https://arxiv.org/abs/2611.24355',
    pdf: 'https://arxiv.org/pdf/2611.24355',
  },
  {
    year: 2026,
    authors: 'Shu Ma',
    title: 'A high-order structure-preserving ALE–SAV finite element method for moving contact line flows',
    journal: 'Preprint',
    details: 'arXiv:2611.10828',
    arxiv: 'https://arxiv.org/abs/2611.10828',
    pdf: 'https://arxiv.org/pdf/2611.10828',
  },
  {
    year: 2026,
    authors: 'Leevan Ling; Shu Ma; Weifeng Qiu; Yizhong Sun',
    title: 'Trace Inverse Estimates and Kernel-based Meshfree Galerkin Methods for Elliptic Interface Problems',
    journal: 'Preprint',
    details: 'arXiv:2610.27537',
    arxiv: 'https://arxiv.org/abs/2610.27537',
    pdf: 'https://arxiv.org/pdf/2610.27537',
  },
  {
    year: 2026,
    authors: 'Shu Ma',
    title: 'High-order energy diminishing ALE-SAV finite element methods for two-phase Navier–Stokes flow',
    journal: 'Preprint',
    details: 'arXiv:2609.35590',
    arxiv: 'https://arxiv.org/abs/2609.35590',
    pdf: 'https://arxiv.org/pdf/2609.35590',
  },
  {
    year: 2026,
    authors: 'Shu Ma; Qiqi Rao',
    title: 'High-order energy-stable BGN parametric finite element methods for geometric flows',
    journal: 'Preprint',
    details: 'arXiv:2608.29877',
    arxiv: 'https://arxiv.org/abs/2608.29877',
    pdf: 'https://arxiv.org/pdf/2608.29877',
  },
  { year: 2026, authors: 'Muhammad Ammad; Leevan Ling; Shu Ma', title: 'B-spline-based ALE-MFS framework for evolving domains', journal: 'Preprint', details: 'arXiv:2601.11041', arxiv: 'https://arxiv.org/abs/2601.11041', status: 'Submitted to Journal of Computational Physics (JCP)' },
  { year: 2025, authors: 'Buyang Li; Shu Ma; Weiwei Sun', title: 'Optimal analysis of finite element methods for the stochastic Stokes equations', journal: 'Mathematics of Computation', details: '94(352), 551–583', doi: '10.1090/mcom/3972', pdf: '/publications/2025-stochastic-stokes-fem.pdf', selected: true },
  { year: 2025, authors: 'Buyang Li; Shu Ma; Weifeng Qiu', title: 'Optimal convergence of the arbitrary Lagrangian–Eulerian interface tracking method for two-phase Navier–Stokes flow without surface tension', journal: 'IMA Journal of Numerical Analysis', details: '46(1)', doi: '10.1093/imanum/draf003', pdf: '/publications/2025-ale-two-phase-flow.pdf', selected: true },
  { year: 2024, authors: 'Shu Ma; Weifeng Qiu; Xiaofeng Yang', title: 'Error analysis with polynomial dependence on ε⁻¹ in SAV methods for the Cahn–Hilliard equation', journal: 'Journal of Scientific Computing', details: '101(3)', doi: '10.1007/s10915-024-02734-8', pdf: '/publications/2024-cahn-hilliard-sav.pdf' },
  { year: 2023, authors: 'Buyang Li; Yanping Lin; Shu Ma; Qiqi Rao', title: 'An exponential spectral method using VP means for semilinear subdiffusion equations with rough data', journal: 'SIAM Journal on Numerical Analysis', details: '61(5), 2305–2326', doi: '10.1137/22M1512041', pdf: '/publications/2023-exponential-spectral-subdiffusion.pdf', selected: true },
  { year: 2023, authors: 'Shu Ma; Jilu Wang; Mingyan Zhang; Zhimin Zhang', title: 'Mass- and energy-conserving Gauss collocation methods for the nonlinear Schrödinger equation with a wave operator', journal: 'Advances in Computational Mathematics', details: '49(6)', doi: '10.1007/s10444-023-10077-5', pdf: '/publications/2023-gauss-collocation-nls-wave.pdf' },
  { year: 2022, authors: 'Buyang Li; Shu Ma; Katharina Schratz', title: 'A semi-implicit exponential low-regularity integrator for the Navier–Stokes equations', journal: 'SIAM Journal on Numerical Analysis', details: '60(4), 2273–2292', doi: '10.1137/21M1437007', pdf: '/publications/2022-low-regularity-navier-stokes.pdf', selected: true },
  { year: 2022, authors: 'Buyang Li; Shu Ma', title: 'Exponential convolution quadrature for nonlinear subdiffusion equations with nonsmooth initial data', journal: 'SIAM Journal on Numerical Analysis', details: '60(2), 503–528', doi: '10.1137/21M1421386', pdf: '/publications/2022-exponential-convolution-subdiffusion.pdf' },
  { year: 2022, authors: 'Buyang Li; Shu Ma; Yuki Ueda', title: 'Analysis of fully discrete finite element methods for 2D Navier–Stokes equations with critical initial data', journal: 'ESAIM: Mathematical Modelling and Numerical Analysis', details: '56(6)', doi: '10.1051/m2an/2022073', pdf: '/publications/2022-fem-critical-navier-stokes.pdf' },
  { year: 2022, authors: 'Xiaobing Feng; Shu Ma', title: 'Stable numerical methods for a stochastic nonlinear Schrödinger equation with linear multiplicative noise', journal: 'Discrete and Continuous Dynamical Systems – Series S', details: '15(4)', doi: '10.3934/dcdss.2021071', pdf: '/publications/2022-stochastic-nls.pdf' },
  { year: 2021, authors: 'Xiaobing Feng; Buyang Li; Shu Ma', title: 'High-order mass- and energy-conserving SAV–Gauss collocation finite element methods for the nonlinear Schrödinger equation', journal: 'SIAM Journal on Numerical Analysis', details: '59(3), 1566–1591', doi: '10.1137/20M1344998', pdf: '/publications/2021-sav-gauss-nls.pdf', selected: true },
  { year: 2021, authors: 'Buyang Li; Shu Ma', title: 'A high-order exponential integrator for nonlinear parabolic equations with nonsmooth initial data', journal: 'Journal of Scientific Computing', details: '87(1)', doi: '10.1007/s10915-021-01438-7', pdf: '/publications/2021-exponential-integrator-parabolic.pdf' },
  { year: 2021, authors: 'Buyang Li; Shu Ma; Na Wang', title: 'Second-order convergence of the linearly extrapolated Crank–Nicolson method for the Navier–Stokes equations with H¹ initial data', journal: 'Journal of Scientific Computing', details: '88(3)', doi: '10.1007/s10915-021-01588-8', pdf: '/publications/2021-crank-nicolson-navier-stokes.pdf' },
  { year: 2019, authors: 'Xiaobing Feng; Hailiang Liu; Shu Ma', title: 'Mass- and energy-conserved numerical schemes for nonlinear Schrödinger equations', journal: 'Communications in Computational Physics', details: '26(5)', doi: '10.4208/cicp.2019.js60.05', pdf: '/publications/2019-mass-energy-nls.pdf' },
];

export function AuthorList({ names }: { names: string }) {
  const parts = names.split('Shu Ma');
  return <>{parts.map((part, i) => <span key={i}>{part}{i < parts.length - 1 && <strong>Shu Ma</strong>}</span>)}</>;
}

export const researchThemes = [
  { number: '01', title: 'Numerical Analysis & PDEs', text: 'Numerical analysis and high-order computational methods for partial differential equations.' },
  { number: '02', title: 'Finite Element, Moving Mesh & Meshfree Methods', text: 'Finite element methods, moving mesh finite element methods, ALE formulations, meshfree methods, and kernel approximation.' },
  { number: '03', title: 'Low-Regularity Methods', text: 'Accurate numerical methods and analysis for rough or nonsmooth data and limited-regularity solutions.' },
  { number: '04', title: 'Structure-Preserving Methods', text: 'Mass conservation, energy conservation and dissipation, and reliable long-time integration.' },
];
