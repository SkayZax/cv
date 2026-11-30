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

export default function Page() {
  const { contact } = cv;
  const lienLisible = (url) => url.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <main>
      <header className="entete">
        <h1>{cv.nom}</h1>
        <p className="titre">{cv.titre}</p>
        <ul className="contact">
          <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          {contact.telephone && (
            <li><a href={`tel:${contact.telephone.replace(/\s/g, "")}`}>{contact.telephone}</a></li>
          )}
          <li>{contact.ville}</li>
          {contact.site && <li><a href={contact.site}>{lienLisible(contact.site)}</a></li>}
          <li><a href={contact.github}>{lienLisible(contact.github)}</a></li>
          <li><a href={contact.linkedin}>{lienLisible(contact.linkedin)}</a></li>
        </ul>
        {cv.infos?.length > 0 && <p className="infos">{cv.infos.join(" · ")}</p>}
        <p className="accroche">{cv.accroche}</p>
      </header>

      <Section id="experiences" titre="Expériences">
        {cv.experiences.map((e) => (
          <article key={e.poste + e.periode} className="item">
            <div className="item-tete">
              <h3>{e.poste} · <span>{e.structure}</span></h3>
              <p className="meta">{e.periode} — {e.lieu}</p>
            </div>
            <ul>{e.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </article>
        ))}
      </Section>

      <Section id="formations" titre="Formation">
        {cv.formations.map((f) => (
          <article key={f.diplome} className="item">
            <div className="item-tete">
              <h3>{f.diplome} · <span>{f.structure}</span></h3>
              <p className="meta">{f.periode}</p>
            </div>
            {f.details && <p>{f.details}</p>}
          </article>
        ))}
      </Section>

      <Section id="projets" titre="Projets">
        {cv.projets.map((p) => (
          <article key={p.nom} className="item">
            <h3>{p.lien ? <a href={p.lien}>{p.nom}</a> : p.nom}</h3>
            <p>{p.description}</p>
          </article>
        ))}
      </Section>

      <div className="colonnes">
        <Section id="competences" titre="Compétences">
          <dl>
            {cv.competences.map((c) => (
              <div key={c.categorie}>
                <dt>{c.categorie}</dt>
                <dd>{c.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="langues" titre="Langues & intérêts">
          <dl>
            {cv.langues.map((l) => (
              <div key={l.langue}>
                <dt>{l.langue}</dt>
                {l.niveau && <dd>{l.niveau}</dd>}
              </div>
            ))}
          </dl>
          <p>{cv.interets.join(" · ")}</p>
        </Section>
      </div>

      <footer>
        <p>
          Site éco-conçu : export statique Next.js, polices système, aucune image,
          aucun traceur. Imprimable directement (Ctrl+P) — pas de PDF à télécharger.
        </p>
      </footer>
    </main>
  );
}
