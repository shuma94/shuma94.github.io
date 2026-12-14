import { PageTitle } from '../components';
import { AuthorList, publications } from '../data';

export default function Publications() {
  const years = [...new Set(publications.map((p) => p.year))];

  return <>
    <PageTitle eyebrow="Publications" title="Research publications" intro="Authors are listed alphabetically by surname."/>
    <div className="content shell">
      {years.map((year) => <section className="year-group" key={year}>
        <h2>{year}</h2>
        <div className="pub-list">
          {year === 2026 && <p className="preprint-heading">Preprints</p>}
          {publications.filter((p) => p.year === year).map((p) => <article className="publication" key={p.title}>
            <div>
              <h3>{p.title}</h3>
              <p><AuthorList names={p.authors}/></p>
              <p className="journal">
                <em>{p.journal}</em>
                {p.arxiv ? p.status && <> · {p.status}</> : <>, {p.details}</>}
              </p>
              <p className="pub-links">
                {p.arxiv && <a href={p.arxiv} target="_blank" rel="noreferrer">{p.details}</a>}
                {p.doi && <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">Journal</a>}
                {p.pdf && <>
                  {(p.arxiv || p.doi) && ' · '}
                  <a href={p.pdf} className="pdf-link" target="_blank" rel="noreferrer" aria-label={`Open PDF: ${p.title}`}>
                    <span className="pdf-icon" aria-hidden="true">PDF</span>
                  </a>
                </>}
              </p>
            </div>
          </article>)}
        </div>
      </section>)}
    </div>
  </>;
}
