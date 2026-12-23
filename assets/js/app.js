(function(){
  const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
  // Cashfree Payment Page: set the hosted URL in assets/js/config.js.
  const paymentUrl = (window.REGENOR_CONFIG && window.REGENOR_CONFIG.cashfreePaymentUrl || '').trim();
  const donateLinks = document.querySelectorAll('.cashfree-donate');
  donateLinks.forEach(link => {
    if (paymentUrl && /^https:\/\//i.test(paymentUrl)) {
      link.href = paymentUrl;
      link.target = '_self';
      link.rel = 'noopener';
      link.addEventListener('click', () => { link.setAttribute('aria-busy', 'true'); });
    } else {
      link.href = '#give';
      link.addEventListener('click', event => {
        event.preventDefault();
        const note = document.getElementById('payment-note');
        if (note) note.textContent = 'Cashfree is not connected yet. Add your Payment Page URL in assets/js/config.js to activate donations.';
      });
    }
  });
  const paymentNote = document.getElementById('payment-note');
  if (paymentNote && paymentUrl) paymentNote.textContent = 'You will be redirected to Cashfree to complete your contribution.';

  const toggle=document.querySelector('.menu-toggle'); const nav=document.querySelector('.nav');
  if(toggle&&nav) toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  // Demo values only. Replace with a backend endpoint that returns reconciled, verified donations.
  // const demoRaisedUsd=0; const goalUsd=5000;
  // Fundraising progress
  // Preserve the HTML defaults until verified donation data
  // becomes available from the backend.
  const amount = document.getElementById('raised-amount');
  const fill = document.getElementById('progress-fill');
  const pct = document.getElementById('progress-percent');
  const status = document.getElementById('campaign-status');
  
  // Do not overwrite the displayed fundraising figures
  // with demo or unverified values.
  const amount=document.getElementById('raised-amount'); const fill=document.getElementById('progress-fill'); const pct=document.getElementById('progress-percent'); const status=document.getElementById('campaign-status');
  if(amount&&fill&&pct){const progress=Math.min(100,Math.max(0,demoRaisedUsd/goalUsd*100));amount.textContent=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(demoRaisedUsd);fill.style.width=progress+'%';pct.textContent=Math.round(progress)+'% funded';if(status&&progress>=100)status.textContent='GOAL REACHED';}
  const form=document.getElementById('land-form'); const message=document.getElementById('form-message');
  if(form) form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=Object.fromEntries(new FormData(form).entries());const subject=encodeURIComponent('Regenor Land Legacy enquiry');const body=encodeURIComponent(Object.entries(data).map(([k,v])=>k+': '+v).join('\n'));message.textContent='Your email application will open with the enquiry details. Review and send it to submit.';window.location.href='mailto:hello@regenor.org?subject='+subject+'&body='+body;});
})();
