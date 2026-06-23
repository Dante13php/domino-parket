import React from 'react';
import { SectionHeading } from '../components/brand/SectionHeading.jsx';
import { Button } from '../components/buttons/Button.jsx';
import { MediaFill } from '../ui/MediaFill.jsx';
import { Container } from '../ui/Container.jsx';
import { Icon } from '../ui/Icon.jsx';
import { guides } from '../data/data.js';

const POSTS = [
  ...guides,
  { tag: 'Инсталация', title: 'Масивен паркет или инженерен — разлики, цена, монтаж', read: '7 мин', finish: 'walnut' },
  { tag: 'Тенденции', title: 'Цветовете на 2026 г. в подовите настилки', read: '5 мин', finish: 'oak-smoked' },
  { tag: 'Поддръжка', title: 'Как да ремонтирате надраскан паркет сами', read: '6 мин', finish: 'cognac' },
];

export function BlogScreen({ go }) {
  return (
    <main>
      <section className="dp-page__hero">
        <Container wide>
          <nav className="dp-crumbs"><a href="#" onClick={(e) => { e.preventDefault(); go('home'); }}>Начало</a><Icon name="chevron-right" size={14} /><span>Блог</span></nav>
          <SectionHeading eyebrow="Блог & Ръководства" rule size="lg"
            title={<>Знание за <em>по-добър</em> избор</>}
            description="Практични статии, сравнения и ръководства от нашите специалисти — всичко, което трябва да знаете преди и след полагането на пода." />
        </Container>
      </section>
      <section className="dp-section">
        <Container wide>
          <div className="dp-grid-3">
            {POSTS.map((a, i) => (
              <article key={a.title} className="dp-article">
                <MediaFill finish={a.finish} pattern="planks" className="dp-article__media" />
                <div className="dp-article__body">
                  <span className="dp-article__tag">{a.tag} · {a.read} четене</span>
                  <h3>{a.title}</h3>
                  <span className="dp-article__link">Прочети <Icon name="arrow-right" size={16} /></span>
                </div>
              </article>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Button variant="outline" size="lg">Зареди повече статии</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
