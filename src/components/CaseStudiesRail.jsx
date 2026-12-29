import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CaseMotionCover } from './CreativeStages';

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudiesRail() {
  const [campaigns, setCampaigns] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    fetch('/api/campaigns')
      .then((r) => r.json())
      .then((data) => setCampaigns(data.campaigns || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!campaigns.length) return;
    const ctx = gsap.context(() => {
      gsap.from('.case-card', {
        y: 42,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.cases-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [campaigns.length]);

  return (
    <section id="work" ref={sectionRef} className="section-pad" style={{ borderTop: '1px solid var(--hairline)' }}>
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <div className="eyebrow">03 / INDIAN CASE REELS</div>
            <h2 className="section-title">Campaigns Built in Mumbai, BLR, Pune & Delhi</h2>
          </div>
          <p className="section-sub">
            Every case below is crafted around Indian internet culture — midnight street hooks,
            filter-coffee ASMR reels, podcast clipping swarms, and zero-ad-burn music drops.
          </p>
        </div>

        <div className="cases-grid">
          {campaigns.map((camp) => (
            <article key={camp.id} className="case-card" data-cursor="VIEW CASE">
              <div className="case-card__img">
                <CaseMotionCover id={camp.id} city={camp.city} />
              </div>
              <div className="case-card__body">
                <div className="case-card__cat">
                  {camp.category} • {camp.client}
                </div>
                <h3>{camp.title}</h3>
                <p>{camp.summary}</p>
                <div className="case-card__stats">
                  {camp.results.map((res) => (
                    <div key={res.label}>
                      <strong>{res.value}</strong>
                      <span>{res.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
