import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const wrapRef = useRef(null);
  const barRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onCompleteRef.current?.();
    };

    const counter = { val: 0 };
    const tl = gsap.timeline({ onComplete: finish });

    tl.to(counter, {
      val: 100,
      duration: 0.9,
      ease: 'power3.inOut',
      onUpdate: () => setPercent(Math.round(counter.val)),
    })
      .to(
        barRef.current,
        {
          width: '100%',
          duration: 0.9,
          ease: 'power3.inOut',
        },
        0
      )
      .set(wrapRef.current, { pointerEvents: 'none' })
      .to(wrapRef.current, {
        yPercent: -100,
        duration: 0.65,
        ease: 'power4.inOut',
        delay: 0.08,
      });

    const fallback = setTimeout(finish, 2100);

    return () => {
      clearTimeout(fallback);
      tl.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className="preloader" aria-hidden="true">
      <div className="preloader__top">
        <span>HIGHPLUG MEDIA // INDIA</span>
        <span>MUMBAI • BLR • DELHI NCR • JAIPUR</span>
      </div>
      <div className="preloader__center">
        <div className="preloader__brand">
          PLUGGING IN<span>.</span>
        </div>
        <div className="preloader__sub">
          SOCIAL OPS • VIRAL CLIPPING PODS • ORGANIC MUSIC VIDEO MARKETING
        </div>
      </div>
      <div className="preloader__bottom">
        <div className="preloader__bar-wrap">
          <div ref={barRef} className="preloader__bar" />
        </div>
        <div className="preloader__count">{String(percent).padStart(2, '0')}%</div>
      </div>
    </div>
  );
}
