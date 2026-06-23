import React from 'react';
import { SectionHeading } from '../components/brand/SectionHeading.jsx';
import { Button } from '../components/buttons/Button.jsx';
import { MediaFill } from '../ui/MediaFill.jsx';
import { Container } from '../ui/Container.jsx';
import { Icon } from '../ui/Icon.jsx';
import { projects } from '../data/data.js';

const GALLERY = [
  ...projects,
  { title: 'Семейна вила', place: 'Несебър', finish: 'walnut' },
  { title: 'Офис пространство', place: 'София', finish: 'oak-light' },
  { title: 'Ателие за изкуство', place: 'Пловдив', finish: 'ash-grey' },
  { title: 'Пентхаус', place: 'Варна', finish: 'cognac' },
];

export function GalleryScreen({ go }) {
  return (
    <main>
      <section className="dp-page__hero">
        <Container wide>
          <nav className="dp-crumbs"><a href="#" onClick={(e) => { e.preventDefault(); go('home'); }}>Начало</a><Icon name="chevron-right" size={14} /><span>Вдъхновение</span></nav>
          <SectionHeading eyebrow="Вдъхновение" rule size="lg"
            title={<>Пространства, <em>създадени</em> с нас</>}
            description="Реализирани проекти — частни домове, хотели, офиси. Открийте вашето вдъхновение." />
        </Container>
      </section>
      <section className="dp-section">
        <Container wide>
          <div className="dp-projects">
            {GALLERY.map((p, i) => (
              <figure key={p.title + i} className={'dp-project' + (i % 5 === 0 ? ' dp-project--lg' : '')}>
                <MediaFill finish={p.finish} pattern={i % 2 === 0 ? 'herringbone' : 'planks'} className="dp-project__media" />
                <figcaption>
                  <span className="dp-project__place"><Icon name="map-pin" size={14} /> {p.place}</span>
                  <h3>{p.title}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Button variant="primary" size="lg" onClick={() => go('contact')}>Заяви консултация</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
