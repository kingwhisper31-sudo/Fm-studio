const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('bookingForm').addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const lines=[
    'Hello FM Digital Studio, I would like to make a booking enquiry.',
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Service: ${data.get('service')}`,
    `Event date: ${data.get('date')||'Not specified'}`,
    `Location: ${data.get('location')||'Not specified'}`,
    `Details: ${data.get('message')||'Not provided'}`
  ];
  const url='https://wa.me/2348060441756?text='+encodeURIComponent(lines.join('\n'));
  document.querySelector('.form-status').textContent='Opening WhatsApp with your enquiry. Please press Send there to submit it to the studio.';
  window.open(url,'_blank','noopener');
});
