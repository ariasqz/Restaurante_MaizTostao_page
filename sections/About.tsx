import VideoNosotros from '@/components/VideoNosotros';

// Íconos de línea propios: se dibujan al entrar en pantalla y se animan al pasar el mouse.
export default function About() {
  return (
<section id="nosotros" className="sec sec-cream">
<div className="wrap" style={{ gap: 56 }}>
<div className="sec-head">
<span className="eyebrow">Conócenos</span>
<h2 className="sec-title">Somos más que un restaurante</h2>
<p className="sec-lead">Rescatamos los sabores santandereanos y peruanos a través de la cocina de autor, con el sabor y la autenticidad que nos representan.</p>
</div>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))', gap: '48px', alignItems: 'center' }}>
<VideoNosotros />
<div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}><article className="card" style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}><svg className="draw" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#5C3A12" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ overflow: 'visible' }}><path pathLength="1" d="M4.75 10.25h14.5" /><path pathLength="1" d="M6.1 10.25c-.75 5.3 1.75 9.5 5.9 9.5s6.65-4.2 5.9-9.5" /><path pathLength="1" d="M6.05 13.1H4.6a1.4 1.4 0 0 1 0-2.85M17.95 13.1h1.45a1.4 1.4 0 0 0 0-2.85" /><path pathLength="1" d="M6.9 14.4c3.3 1.05 6.9 1.05 10.2 0" /><g className="bi-a bi-steam bi-acc"><path pathLength="1" d="M9.4 7.6c-.9-.9.9-1.9 0-3.4" /></g><g className="bi-a bi-steam bi-acc d1"><path pathLength="1" d="M12 7.6c-.9-1 .9-2.1 0-3.85" /></g><g className="bi-a bi-steam bi-acc d2"><path pathLength="1" d="M14.6 7.6c-.9-.9.9-1.9 0-3.4" /></g></svg><div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}><h3 style={{ margin: '0', fontFamily: 'var(--font-arvo), Georgia, serif', fontSize: '24px' }}>Nuestra misión</h3><p style={{ margin: '0', fontSize: '17px', lineHeight: 1.6, color: '#57534E', textWrap: 'pretty' }}>Somos una empresa dedicada a rescatar los sabores tradicionales santandereanos y peruanos, fusionándolos a través de la cocina de autor, con el sabor y la autenticidad que nos representan, ofreciendo a nuestros clientes platos únicos que transmiten nuestra pasión por este arte.</p></div></article><article className="card" style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}><svg className="draw" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#5C3A12" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ overflow: 'visible' }}><g className="bi-a bi-sun bi-acc"><circle pathLength="1" cx="17.5" cy="5.75" r="2" /></g><path pathLength="1" d="M2.5 19.25 7.6 11.1l1.9 2.4 2.4-3.9 3.3 4.6 1.6-1.9 4.7 6.95" /><path pathLength="1" d="M2 19.25h20" /><path pathLength="1" d="M9.5 13.5 11 16.25 10.25 19.25" /></svg><div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}><h3 style={{ margin: '0', fontFamily: 'var(--font-arvo), Georgia, serif', fontSize: '24px' }}>Nuestra visión</h3><p style={{ margin: '0', fontSize: '17px', lineHeight: 1.6, color: '#57534E', textWrap: 'pretty' }}>Ser reconocidos como un referente gastronómico en Santander y Colombia por nuestra autenticidad en la cocina de autor que enaltece la tradición santandereana y peruana: un espacio donde cada plato sea una experiencia inolvidable.</p></div></article></div>
</div>
<div className="values"><article className="card value">
<svg className="draw" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#5C3A12" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ overflow: 'visible' }}><path pathLength="1" d="M3.5 20.25 20.5 16.5M3.5 16.5l17 3.75" /><g className="bi-a bi-flame"><path pathLength="1" d="M12 15.25c-2.75 0-4.5-1.85-4.5-4.25 0-2.65 2-3.85 2.75-6.5.95 1.25 1.35 2.4 1.3 3.45 1-.75 1.7-1.85 1.9-3.2 1.85 1.75 3.05 3.9 3.05 6.25 0 2.4-1.75 4.25-4.5 4.25z" /></g><g className="bi-a bi-core bi-acc"><path pathLength="1" d="M12 15.25c-1.1 0-1.8-.8-1.8-1.8 0-1.1.85-1.75 1.8-3 .95 1.25 1.8 1.9 1.8 3 0 1-.7 1.8-1.8 1.8z" /></g></svg>
<h3>Pasión</h3>
<p>Cada plato es preparado con amor y dedicación.</p>
</article><article className="card value">
<svg className="draw" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#5C3A12" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ overflow: 'visible' }}><path pathLength="1" d="M12 2.75c2.4 0 3.75 3.1 3.75 7.1S14.4 17 12 17s-3.75-3.15-3.75-7.15S9.6 2.75 12 2.75z" /><path pathLength="1" d="M8.45 7.6h7.1M8.4 11.6h7.2M12 3v13.75" /><g className="bi-a bi-huskl bi-acc"><path pathLength="1" d="M12 21.25c-.6-2.9-2.8-5.1-6.25-5.85.35 3.3 2.8 5.5 6.25 5.85z" /></g><g className="bi-a bi-huskr bi-acc"><path pathLength="1" d="M12 21.25c.6-2.9 2.8-5.1 6.25-5.85-.35 3.3-2.8 5.5-6.25 5.85z" /></g></svg>
<h3>Calidad</h3>
<p>Ingredientes frescos y de la más alta calidad.</p>
</article><article className="card value">
<svg className="draw" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#5C3A12" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ overflow: 'visible' }}><g className="bi-a bi-belly"><ellipse pathLength="1" cx="17.1" cy="11.6" rx="4.4" ry="3.7" /></g><ellipse pathLength="1" cx="10.4" cy="12.1" rx="1.9" ry="1.45" /><circle pathLength="1" cx="6" cy="10.8" r="2.05" /><g className="bi-a bi-antl"><path pathLength="1" d="M5 9C4.5 7.5 3.5 6.6 2.3 6.4" /></g><g className="bi-a bi-antr"><path pathLength="1" d="M6.8 8.9c.25-1.55 1.05-2.65 2.25-3.15" /></g><path pathLength="1" d="M9.2 13.25 7 14.7l-1.2 2.8M10.4 13.55l-.45 4.2M11.6 13.25l2 1.75 1 2.6" /></svg>
<h3>Tradición</h3>
<p>Rescatamos los sabores auténticos de nuestra tierra.</p>
</article></div>
</div>
</section>
  );
}
