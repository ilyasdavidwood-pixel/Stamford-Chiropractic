'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const header=document.querySelector('.site-header'), progress=document.querySelector('.progress'), hero=document.querySelector('.hero'), heroImage=document.querySelector('.hero-visual img');
let scheduled=false;
function updateScroll(){const y=window.scrollY||0;const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=(total>0?Math.max(0,Math.min(100,y/total*100)):0)+'%';header.classList.toggle('scrolled',y>15);if(hero&&heroImage){if(!reduced.matches&&innerWidth>1000&&y<hero.offsetHeight){heroImage.style.translate='0 '+Math.min(y*.13,100)+'px';}else heroImage.style.translate='';}scheduled=false;}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
if('IntersectionObserver' in window&&!reduced.matches){const items=[...document.querySelectorAll('.reveal')];const obs=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}}},{threshold:.06,rootMargin:'0px 0px -6px 0px'});document.documentElement.classList.add('motion-ready');items.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('visible');else obs.observe(el);el.addEventListener('focusin',()=>el.classList.add('visible'));});}
const menu=document.querySelector('.menu-toggle'),mobile=document.querySelector('.mobile-menu');
function setMenu(open,focus=false){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');mobile.hidden=!open;if(focus)menu.focus();}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
mobile.querySelectorAll('a,button').forEach(el=>el.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobile.hidden)setMenu(false,true)});
document.addEventListener('click',e=>{if(!mobile.hidden&&!header.contains(e.target))setMenu(false)});
matchMedia('(min-width:1001px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
const care={
 back:{sub:'Back, neck & headaches',title:'Everyday movement.',desc:'Discuss concerns affecting your back, neck or daily movement. Your practitioner will consider your history, assessment and suitability for care.'},
 joint:{sub:'Shoulder, hip, knee, foot & wrist',title:'Room to move.',desc:'Explore concerns affecting joints, movement and daily activities. Following assessment, appropriate options and alternatives can be discussed.'},
 sport:{sub:'Activity-related concerns',title:'Care for active lives.',desc:'Whether you are managing an activity-related concern or returning to your usual movement, your practitioner can assess the situation and discuss appropriate next steps.'},
 first:{sub:'Consultation & assessment',title:'It starts with listening.',desc:'Your first visit centres on your concerns, health history and goals. Your chiropractor will assess whether care is suitable and explain options before proceeding.'}
};
const careTabs=[...document.querySelectorAll('.care-tab')],panel=document.querySelector('#care-panel'),careDetail=document.querySelector('.care-detail');
function chooseCare(tab){const d=care[tab.dataset.care];if(!d)return;careTabs.forEach(t=>{const active=t===tab;t.classList.toggle('is-active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});panel.setAttribute('aria-labelledby',tab.id);document.querySelector('#care-sub').textContent=d.sub;document.querySelector('#care-title').textContent=d.title;document.querySelector('#care-description').textContent=d.desc;careDetail.classList.remove('change');void careDetail.offsetWidth;careDetail.classList.add('change');}
careTabs.forEach((tab,i)=>{tab.addEventListener('click',()=>chooseCare(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(i+1)%careTabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(i-1+careTabs.length)%careTabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=careTabs.length-1;else return;e.preventDefault();careTabs[next].focus();chooseCare(careTabs[next]);});});
const gallery=[
 {kicker:'The arrival',title:'A warmer welcome.',desc:'A calm, understated entrance.'},
 {kicker:'The quiet lounge',title:'Space to pause.',desc:'Warm lighting and secluded seating.'},
 {kicker:'The interior',title:'Attention to detail.',desc:'Natural finishes and sculptural seating.'}
];
let idx=0;const slides=[...document.querySelectorAll('.gallery-slide')],gcontent=document.querySelector('.gallery-content');function changeGallery(next){idx=(next+gallery.length)%gallery.length;slides.forEach((img,i)=>{img.classList.toggle('active',i===idx);img.setAttribute('aria-hidden',String(i!==idx))});document.querySelector('#gallery-count').textContent=idx+1;document.querySelector('#gallery-kicker').textContent=gallery[idx].kicker;document.querySelector('#gallery-title').textContent=gallery[idx].title;document.querySelector('#gallery-description').textContent=gallery[idx].desc;gcontent.classList.remove('change');void gcontent.offsetWidth;gcontent.classList.add('change');}
if(slides.length){document.querySelector('#gallery-prev').addEventListener('click',()=>changeGallery(idx-1));document.querySelector('#gallery-next').addEventListener('click',()=>changeGallery(idx+1));let touchX=0,touchY=0;const frame=document.querySelector('.gallery-frame');frame.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY;},{passive:true});frame.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)changeGallery(idx+(dx<0?1:-1));},{passive:true});changeGallery(0);}

/* Appointment enquiries are prepared locally and opened in the visitor's email app. */
const bookingForm = document.querySelector('#booking-form');
if (bookingForm) {
  const result = document.querySelector('#booking-result');
  const copyButton = document.querySelector('#copy-enquiry');
  let preparedText = '';
  const email = 'vin@stamfordchiropractic.co.uk';
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const fields = new FormData(bookingForm);
    const get = key => String(fields.get(key) || '').trim();
    const appointment = get('Appointment type');
    const subject = 'Fitzrovia Chiropractic — ' + appointment;
    const body = [
      'Hello Vin,', '', 'I would like to enquire about an appointment at Fitzrovia Chiropractic.',
      '', 'Appointment type: ' + appointment,
      'Name: ' + get('Name'),
      'Phone: ' + get('Phone number'),
      'Email: ' + get('Email'),
      '', 'Message: ' + (get('Message') || 'No additional message.'), '', 'Thank you.'
    ].join('\r\n');
    const mailto = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    preparedText = 'To: ' + email + '\nSubject: ' + subject + '\n\n' + body;
    if (navigator.clipboard) copyButton.hidden = false;
    result.hidden = false;
    result.textContent = 'Your email app should open with your enquiry ready. Please review it and press Send. If it does not open, email Vin directly at ' + email + '.';
    window.location.href = mailto;
  });
  copyButton.addEventListener('click', async () => {
    if (!preparedText || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      result.textContent = 'Enquiry copied. Paste it into an email and send it to ' + email + '.';
    } catch {
      result.textContent = 'Unable to copy the enquiry. Please email the practice directly at ' + email + '.';
    }
  });
}
