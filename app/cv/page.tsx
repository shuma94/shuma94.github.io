import { PageTitle } from '../components';

const jobs = [
  ['Research Assistant Professor','Department of Mathematics, Hong Kong Baptist University','March 2025–present','Academic mentor: Prof. Leevan Ling','Hong Kong'],
  ['Postdoctoral Fellow','National University of Singapore','March 2024–February 2025','Mentor: Prof. Weizhu Bao','Singapore'],
  ['Postdoctoral Fellow','City University of Hong Kong','September 2022–February 2024','Mentor: Prof. Weifeng Qiu','Hong Kong'],
  ['Assistant Researcher','Department of Applied Mathematics, The Hong Kong Polytechnic University','April–August 2019','','Hong Kong'],
];
const education = [
  ['Ph.D. in Computational Mathematics','The Hong Kong Polytechnic University','2019–2022','Supervisors: Prof. Buyang Li and Prof. Yanping Lin','Hong Kong'],
  ['Long-Term Research Visit','Department of Mathematics, University of Tennessee','2017–2018','Host: Prof. Xiaobing Feng','Knoxville, Tennessee, USA'],
  ['Doctoral Studies (Direct-Entry Programme)','School of Science, Northwestern Polytechnical University','2016–2019','Supervisor: Prof. Yufeng Nie','Xi’an, China'],
  ['B.Sc. in Information and Computing Science','Northwestern Polytechnical University','2012–2016','','Xi’an, China'],
];
export default function CV(){return <><PageTitle eyebrow="Curriculum vitae" title="Academic background" intro="Education, appointments, and selected honors."/><div className="content shell"><div className="cv-grid"><section className="cv-block"><h2>Academic Appointments</h2>{jobs.map(j=><article className="cv-entry" key={j[0]+j[1]}><h3>{j[0]}</h3><p>{j[1]} · {j[4]}<br/>{j[2]}{j[3]&&<><br/>{j[3]}</>}</p></article>)}</section><section className="cv-block"><h2>Education</h2>{education.map(e=><article className="cv-entry" key={e[0]+e[1]}><h3>{e[0]}</h3><p>{e[1]} · {e[4]}<br/>{e[2]}{e[3]&&<><br/>{e[3]}</>}</p></article>)}</section></div><section className="cv-block"><h2>Selected Honor</h2><p>Outstanding PhD Thesis Award 2022/23, Faculty of Science, The Hong Kong Polytechnic University (2023).</p></section></div></>}
