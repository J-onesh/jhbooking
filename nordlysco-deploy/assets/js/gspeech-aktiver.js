/* Oplæsning aktiveres kun efter en aktiv handling fra læseren. Tekster følger sidens sprog. */
(function(){
  'use strict';
  const T = (k, fb) => (window.nordlysT && window.nordlysT(k)) || fb;
  const body=document.querySelector('article .article-body');
  if(!body || document.querySelector('.nordlys-listen-prompt'))return;
  const style=document.createElement('style');
  style.textContent='.nordlys-listen-prompt{margin:0 auto 1rem;padding:.9rem 1rem;border:1px solid #c5ded9;border-radius:.5rem;background:#f0f9f7;font:14px/1.5 Arial,sans-serif;max-width:76ch}.nordlys-listen-prompt button{background:#102d41;color:#fff;border:0;border-radius:.35rem;padding:.7rem 1rem;font-weight:700;cursor:pointer}.nordlys-listen-prompt button:focus-visible{outline:3px solid #008c6d;outline-offset:3px}.nordlys-listen-prompt p{margin:.45rem 0 0;font-size:12px;color:#40585c}.nordlys-listen-prompt a{color:#126c5d}';document.head.append(style);
  const wrap=document.createElement('div');wrap.className='nordlys-listen-prompt';
  const button=document.createElement('button');button.type='button';button.textContent=T('listen-btn','▶  Lyt til artiklen');
  const note=document.createElement('p');
  /* Noten tegnes på ny ved sprogskift (før blev kun knappen oversat, og noten blev stående på det sprog, siden blev indlæst på). */
  function tegnNote(){const link=document.createElement('a');link.href='https://gspeech.io/privacy-policy';link.target='_blank';link.rel='noopener noreferrer';link.textContent=T('listen-privacy','GSpeechs privatlivspolitik');note.replaceChildren(T('listen-note','Oplæsning leveres af GSpeech. Når du aktiverer funktionen, forbindes din enhed til deres tjeneste. '),link);}
  tegnNote();
  wrap.append(button,note);body.before(wrap);
  let fejl=false;
  function sprogFejl(){fejl=true;button.disabled=false;button.textContent=T('listen-retry','Prøv at indlæse oplæsning igen');note.textContent=T('listen-fail','Afspilleren kunne ikke indlæses. Prøv igen senere.');}
  button.addEventListener('click',()=>{
    fejl=false;tegnNote();
    button.disabled=true;button.textContent=T('listen-loading','Indlæser afspiller …');body.querySelectorAll('figure, sup, .deep-references, .ai-note').forEach(el=>el.classList.add('nospeech'));body.classList.add('gsp_multipage');
    const s=document.createElement('script');s.src='https://widget.gspeech.io/76d27f3dc72b08c756f2719be2670143';s.async=true;
    let done=false;
    const obs=new MutationObserver(()=>{if(body.querySelector('.ssplayer_full')){done=true;obs.disconnect();button.remove();}});
    obs.observe(body,{childList:true,subtree:true});
    s.onerror=()=>{obs.disconnect();sprogFejl();s.remove();};
    document.body.appendChild(s);
    setTimeout(()=>{if(!done && button.disabled){obs.disconnect();sprogFejl();}},20000);
  });
  document.addEventListener('nordlys:lang',()=>{
    if(document.body.contains(button)&&!button.disabled){button.textContent=T(fejl?'listen-retry':'listen-btn','▶  Lyt til artiklen');}
    if(fejl){note.textContent=T('listen-fail','Afspilleren kunne ikke indlæses. Prøv igen senere.');}
    else{tegnNote();}
  });
})();
