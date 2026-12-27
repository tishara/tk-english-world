(() => {
  const form = document.getElementById('enquiry-form');
  const status = document.getElementById('enquiry-status');
  const whatsapp = window.TKContact;
  const explain = text => {status.hidden=false;status.textContent=text};
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = ['Hello TK Teacher! I would like to enquire about English classes.',
      'Parent’s name: '+data.get('parent'), 'Phone / WhatsApp: '+data.get('phone'),
      'Child’s grade: '+data.get('grade'), 'Message: '+data.get('message')].join('\n');
    if (!whatsapp.number) {
      explain('Your enquiry is ready. The official WhatsApp number will be added soon. Please keep your details for now.');
      return;
    }
    window.open(whatsapp.url(message),'_blank','noopener,noreferrer');
    explain('Your enquiry is ready in WhatsApp. Please send the message there.');
  });
  document.querySelectorAll('.contact-page #nav-wa, .contact-whatsapp, .contact-page footer .wa-link').forEach(a=>{
    a.addEventListener('click',e=>{
      if(!whatsapp.number){e.preventDefault();explain('The official WhatsApp number will be added soon.');status.scrollIntoView({block:'nearest',behavior:'smooth'});}
    });
  });
  document.querySelector('[data-info="faq"]')?.addEventListener('click',()=>document.querySelector('#contact-faq').showModal());
})();
