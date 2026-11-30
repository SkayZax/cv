// Server Component : rendu au build, aucun JavaScript propre à la page envoyé au navigateur.
import { cv } from "../data/cv";

function Section({ id, titre, children }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{titre}</h2>
      {children}
    </section>
  );
}

const lienLisible = (url) => url.replace(/^https?:\/\/(www\.)?/, "");

export default function Page() {
  const { contact } = cv;
  const interets = cv.interets.filter(Boolean);

  return (
    <main>
      <header className="entete">
        <h1>{cv.nom}</h1>
        {cv.titre && <p className="titre">{cv.titre}</p>}
        <ul className="contact">
          {contact.email && <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
          {contact.telephone && (
            <li><a href={`tel:${contact.telephone.replace(/[^\d+]/g, "")}`}>{contact.telephone}</a></li>
          )}
          {contact.ville && <li>{contact.ville}</li>}
          {contact.site && <li><a href={contact.site}>{lienLisible(contact.site)}</a></li>}
          {contact.github && <li><a href={contact.github}>{lienLisible(contact.github)}</a></li>}
          {contact.linkedin && <li><a href={contact.linkedin}>{lienLisible(contact.linkedin)}</a></li>}
        </ul>
        {cv.infos?.length > 0 && <p className="infos">{cv.infos.join(" · ")}</p>}
        {cv.accroche && <p className="accroche">{cv.accroche}</p>}
      </header>

      {cv.experiences.length > 0 && (
        <Section id="experiences" titre="Expériences">
          {cv.experiences.map((e, i) => (
            <article key={i} className="item">
              <div className="item-tete">
                <h3>{e.poste}{e.structure && <> · <span>{e.structure}</span></>}</h3>
                <p className="meta">{[e.periode, e.lieu].filter(Boolean).join(" — ")}</p>
              </div>
              {e.details.length > 0 && <ul>{e.details.map((d, j) => <li key={j}>{d}</li>)}</ul>}
            </article>
          ))}
        </Section>
      )}

      {cv.formations.length > 0 && (
        <Section id="formations" titre="Formation">
          {cv.formations.map((f, i) => (
            <article key={i} className="item">
              <div className="item-tete">
                <h3>{f.diplome}{f.structure && <> · <span>{f.structure}</span></>}</h3>
                {f.periode && <p className="meta">{f.periode}</p>}
              </div>
              {f.details && <p>{f.details}</p>}
            </article>
          ))}
        </Section>
      )}

      {cv.projets.length > 0 && (
        <Section id="projets" titre="Projets">
          {cv.projets.map((p, i) => (
            <article key={i} className="item">
              <h3>{p.lien ? <a href={p.lien}>{p.nom}</a> : p.nom}</h3>
              {p.description && <p>{p.description}</p>}
            </article>
          ))}
        </Section>
      )}

      <div className="colonnes">
        {cv.competences.length > 0 && (
          <Section id="competences" titre="Compétences">
            <dl>
              {cv.competences.map((c, i) => (
                <div key={i}>
                  <dt>{c.categorie}</dt>
                  <dd>{c.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        {(cv.langues.length > 0 || interets.length > 0) && (
          <Section id="langues" titre="Langues & intérêts">
            {cv.langues.length > 0 && (
              <dl>
                {cv.langues.map((l, i) => (
                  <div key={i}>
                    <dt>{l.langue}</dt>
                    {l.niveau && <dd>{l.niveau}</dd>}
                  </div>
                ))}
              </dl>
            )}
            {interets.length > 0 && <p>{interets.join(" · ")}</p>}
          </Section>
        )}
      </div>

      <footer>
        <p>
          Site éco-conçu : export statique Next.js, polices système, aucune image téléchargée,
          aucun traceur. Imprimable directement (Ctrl+P) — pas de PDF à télécharger.
        </p>
      </footer>
    </main>
  );
}
