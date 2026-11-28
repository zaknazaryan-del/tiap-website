/* TIAP.es — intentionally plain JS: no tracking, no external runtime dependencies. */
/* Fill these ONLY with the verified public business details before launch. */
const CONTACT_DATA = {
  address: '',
  email: '',
  phone: '',
  whatsappNumber: '', // E.164 digits, no plus/spaces, example format only: 34xxxxxxxxx
  instagramUrl: ''     // verified official Instagram profile URL
};
/* Requires approved published privacy notices and Netlify form notifications. */
const FORMS_ENABLED = false;

(function(){
  'use strict';
  const body = document.body;
  const lang = body.dataset.lang || 'es';
  const query = new URLSearchParams(location.search);
  const menuButton=document.querySelector('.menu-toggle');
  const mobileNav=document.querySelector('#mobile-nav');
  if(menuButton&&mobileNav){
    menuButton.addEventListener('click',()=>{
      const expanded=menuButton.getAttribute('aria-expanded')==='true';
      menuButton.setAttribute('aria-expanded',String(!expanded));
      mobileNav.hidden=expanded;
    });
    mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false')}));
  }
  document.querySelectorAll('.brand-img').forEach(img=>{
    const brand=img.closest('.brand'), fallback=brand.querySelector('.brand-text');
    img.addEventListener('load',()=>{img.style.display='block';fallback.style.display='none'});
    img.addEventListener('error',()=>{img.style.display='none';fallback.style.display='flex'});
    if(img.complete&&img.naturalWidth>0){img.style.display='block';fallback.style.display='none'}
  });
  document.querySelectorAll('.visual-frame picture img').forEach(img=>{
    const frame=img.closest('.visual-frame');
    img.addEventListener('load',()=>frame.classList.add('photo-loaded'));
    img.addEventListener('error',()=>frame.classList.remove('photo-loaded'));
    if(img.complete&&img.naturalWidth>0)frame.classList.add('photo-loaded');
  });

  const cat=document.getElementById('catalogue-ui');
  if(cat){
    const search=cat.querySelector('#catalogue-search');
    const clear=cat.querySelector('#clear-filters');
    const counter=cat.querySelector('#catalogue-results');
    const selector=cat.querySelector('.catalogue-selector');
    const selectorButton=cat.querySelector('#catalogue-selector-toggle');
    const selectorMenu=cat.querySelector('#catalogue-selector-menu');
    const selectorCurrent=cat.querySelector('#catalogue-selector-current');
    const defaultLabel=selectorCurrent.textContent.trim();
    const families=[...cat.querySelectorAll('.catalogue-family')];
    const areas=[...cat.querySelectorAll('.category')];
    const normalize=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
    let lastSearch='';
    let chosenFamily='all';
    let chosenArea='all';
    let chosenApp='all';
    const menus=[...selectorMenu.querySelectorAll('.catalogue-menu-group')];
    const subAreas=[...selectorMenu.querySelectorAll('.catalogue-menu-area')];
    const closeMenu=()=>{
      selector.open=false;
      subAreas.forEach(a=>a.open=false);
      menus.forEach(g=>g.open=false);
    };
    selectorButton.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'){
        e.preventDefault();selector.open=true;
        selectorMenu.querySelector('a').focus();
      }
    });
    const apply=()=>{
      const term=normalize(search.value.trim());
      let count=0;
      areas.forEach(area=>{
        const allowed=(chosenFamily==='all'||area.dataset.family===chosenFamily)&&(chosenArea==='all'||area.dataset.area===chosenArea);
        let matches=0;
        area.querySelectorAll('.catalogue-item').forEach(item=>{
          const hit=allowed&&(chosenApp==='all'||item.dataset.appId===chosenApp)&&(!term||normalize(item.dataset.search).includes(term));
          item.hidden=!hit;
          if(hit){matches++;count++}
        });
        area.hidden=matches===0;
        if(term||chosenArea!=='all'||chosenApp!=='all')area.open=matches>0;
        else if(lastSearch)area.open=false;
      });
      families.forEach(f=>{f.hidden=![...f.querySelectorAll('.category')].some(a=>!a.hidden)});
      counter.textContent=`${count} ${cat.dataset.resultsWord}`;
      lastSearch=term;
    };
    // Hover reveals each level while preserving the previous open panel.
    const hoverDesktop=()=>window.matchMedia('(min-width:1101px) and (hover:hover)').matches;
    menus.forEach(group=>group.addEventListener('pointerenter',()=>{
      if(!selector.open||!hoverDesktop())return;
      menus.forEach(other=>{if(other!==group){other.open=false;other.querySelectorAll('.catalogue-menu-area').forEach(x=>x.open=false)}});
      group.open=true;
    }));
    subAreas.forEach(area=>area.addEventListener('pointerenter',()=>{
      if(!selector.open||!hoverDesktop())return;
      area.closest('.catalogue-submenu').querySelectorAll('.catalogue-menu-area').forEach(other=>{if(other!==area)other.open=false});
      area.open=true;
    }));
    // Native details supplies the same 3 levels on touch and keyboard.
    subAreas.forEach(area=>area.addEventListener('toggle',()=>{
      if(!area.open)return;
      area.closest('.catalogue-submenu').querySelectorAll('.catalogue-menu-area').forEach(other=>{if(other!==area)other.open=false});
    }));
    const links=[...selectorMenu.querySelectorAll('[data-filter-family]')];
    links.forEach(link=>link.addEventListener('click',e=>{
      e.preventDefault();
      chosenFamily=link.dataset.filterFamily||'all';
      chosenArea=link.dataset.filterArea||'all';
      chosenApp=link.dataset.filterApplication||'all';
      const parentGroup=link.closest('.catalogue-menu-group');
      selectorCurrent.textContent=(chosenApp!=='all'||chosenArea!=='all')?link.textContent.trim():
        (chosenFamily!=='all'&&parentGroup?parentGroup.querySelector('.catalogue-group-trigger span').textContent.trim():defaultLabel);
      links.forEach(x=>x.classList.toggle('is-current',x===link));
      apply();
      const target=chosenApp!=='all'?cat.querySelector('#app-'+chosenApp.replace('.','-')):null;
      if(target){target.open=true;}
      closeMenu();
      if(target){
        // Scroll to the selected application and display its full explanation.
        history.replaceState(null,'','#'+target.id);
        requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'smooth'}));
      }else if(chosenArea!=='all'){
        const area=cat.querySelector('#area-'+chosenArea);
        if(area)requestAnimationFrame(()=>area.scrollIntoView({block:'start',behavior:'smooth'}));
      }else{
        requestAnimationFrame(()=>cat.scrollIntoView({block:'start',behavior:'smooth'}));
      }
    }));
    search.addEventListener('input',()=>{chosenApp='all';apply()});
    clear.addEventListener('click',()=>{
      search.value='';chosenFamily='all';chosenArea='all';chosenApp='all';
      selectorCurrent.textContent=defaultLabel;
      links.forEach(x=>x.classList.remove('is-current'));
      apply();closeMenu();search.focus();
    });
    document.addEventListener('pointerdown',e=>{if(!selector.contains(e.target))closeMenu()});
    cat.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&selector.open){closeMenu();selectorButton.focus()}
    });
    apply();
    const anchor=new URL(location.href).hash;
    if(anchor==='#sales'||anchor==='#administration'||anchor==='#operations'){
      const node=document.querySelector(anchor);
      if(node)requestAnimationFrame(()=>node.scrollIntoView({block:'start'}));
    }
  }

  const studyPanel=document.getElementById('apply-for-study');
  const generalPanel=document.getElementById('general-contact');
  const confirmation=document.getElementById('form-confirmation');
  if(studyPanel&&generalPanel){
    const toggle=()=>{
      const general=location.hash==='#general-contact';
      studyPanel.hidden=general;
      generalPanel.hidden=!general;
      if(location.hash==='#apply-for-study'||general){
        requestAnimationFrame(()=>{(general?generalPanel:studyPanel).scrollIntoView({block:'start',behavior:'smooth'})});
      }
    };
    toggle();
    window.addEventListener('hashchange',toggle);
    const sent=query.get('sent');
    const pendingKey='tiap_form_post_pending';
    const pendingForm = sessionStorage.getItem(pendingKey);
    if((sent==='study' && pendingForm==='study')||(sent==='general' && pendingForm==='general')){
      sessionStorage.removeItem(pendingKey);
      const msgs={
        en:{general:'Thank you. Your message has been received.',study:'Thank you. Your study application has been received. We will contact you to arrange a short conversation.'},
        es:{general:'Gracias. Hemos recibido tu mensaje.',study:'Gracias. Hemos recibido tu solicitud de estudio. Contactaremos contigo para acordar una breve conversación.'},
        ca:{general:'Gràcies. Hem rebut el teu missatge.',study:'Gràcies. Hem rebut la teva sol·licitud d’estudi. Et contactarem per acordar una conversa breu.'},
        hy:{general:'Շնորհակալություն։ Ձեր հաղորդագրությունը ստացվել է։',study:'Շնորհակալություն։ Ձեր ուսումնասիրության հայտը ստացվել է։ Մենք կկապվենք ձեզ հետ։'}
      };
      confirmation.hidden=false;
      document.getElementById('confirmation-text').textContent=msgs[lang]?.[sent] || msgs.en[sent];
      generalPanel.hidden=sent!=='general';studyPanel.hidden=sent==='general';
    }
    const values={address:CONTACT_DATA.address,email:CONTACT_DATA.email,phone:CONTACT_DATA.phone};
    Object.entries(values).forEach(([name,value])=>{
      const node=document.querySelector(`[data-contact="${name}"]`);
      if(!node||!value)return;
      const a=document.createElement('a');
      a.textContent=value;
      a.href=name==='email'?`mailto:${value}`:name==='phone'?`tel:${value.replace(/[^+\d]/g,'')}`:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`;
      node.replaceWith(a);
    });
    function activateSocial(key,url){
      const el=document.querySelector(`[data-social="${key}"]`);
      if(!el||!url)return;
      const a=document.createElement('a');
      a.href=url;a.target='_blank';a.rel='noopener noreferrer';
      a.innerHTML=el.innerHTML;a.setAttribute('aria-label',key);
      el.replaceWith(a);
    }
    if(CONTACT_DATA.whatsappNumber)activateSocial('whatsapp','https://wa.me/'+CONTACT_DATA.whatsappNumber.replace(/\D/g,''));
    if(/^https:\/\/(www\.)?instagram\.com\//.test(CONTACT_DATA.instagramUrl))activateSocial('instagram',CONTACT_DATA.instagramUrl);
    if(!FORMS_ENABLED){
      document.querySelectorAll('.netlify-form').forEach(form=>form.addEventListener('submit',event=>event.preventDefault()));
    }
    if(FORMS_ENABLED){
      document.querySelectorAll('.netlify-form').forEach(form=>form.addEventListener('submit',()=>{
        // Marks a genuine, same-session POST attempt; no personal form data is stored.
        if(form.checkValidity()) sessionStorage.setItem(pendingKey,form.name.includes('study')?'study':'general');
      }));
      document.querySelectorAll('.netlify-form .form-submit').forEach(b=>{b.disabled=false;b.removeAttribute('aria-disabled')});
    }
  }
})();
