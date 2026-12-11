/* Demo only. Never transmit booking data or persist customer/medical fields. */
(() => {
  'use strict';
  const message='Đặt lịch tư vấn thành công — Đây là bản demo, thông tin chưa được gửi đến phòng khám.';
  const storageKey='wedo-demo-selection-v1';
  const $=id=>document.getElementById(id);
  const form=document.querySelector('#booking-form, #detail-booking-form, #results-booking-form, #pricing-booking-form');
  if(!form)return;
  const landing=form.id==='booking-form';
  const prefix=landing?'bk':form.id==='detail-booking-form'?'dbk':form.id==='results-booking-form'?'rbk':'pbk';
  const field=key=>$(prefix+'-'+key);
  const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const canonical=value=>{
    const s=String(value||'').toLowerCase();
    if(s.includes('combo'))return 'combo:'+value;
    if(s.includes('botox'))return 'botox';if(s.includes('filler'))return 'filler';if(s.includes('skin booster')||s==='skin_booster')return 'skin_booster';
    if(s.includes('meso')||s.includes('bap'))return 'meso';if(s.includes('biostim'))return 'biostim';if(s.includes('prp')||s.includes('prf'))return 'prp';return 'consultation';
  };
  const selectTreatment=value=>{
    const select=field('treatment'); if(!select)return;
    const key=canonical(value);let option=[...select.options].find(o=>o.value===value)||[...select.options].find(o=>canonical(o.value)===key);
    if(!option && value){option=new Option(value,value);select.add(option);}
    if(option)select.value=option.value;save();
  };
  let slot='', step=1;
  const allowedSlots=['09:30','11:00','14:30','16:00','17:30','19:00'];
  let state={};try{state=JSON.parse(sessionStorage.getItem(storageKey)||'{}')||{};}catch{}
  function save(){
    const branch=field('branch')?.selectedIndex, doctor=field('doctor')?.value, date=field('date')?.value;
    const treatment=canonical(field('treatment')?.value);
    // Explicit allowlist: names, phone, email, notes and concerns cannot enter storage.
    try{sessionStorage.setItem(storageKey,JSON.stringify({treatment,branch,doctor,date,slot}));}catch{}
  }
  const date=field('date');if(date){date.min=today();date.required=true;date.value=state.date>=today()?state.date:today();}
  ['treatment','branch','doctor'].forEach(key=>{if(field(key))field(key).required=true;});
  if(Number.isInteger(state.branch)&&field('branch')?.options[state.branch])field('branch').selectedIndex=state.branch;
  if(state.doctor&&[...field('doctor').options].some(o=>o.value===state.doctor))field('doctor').value=state.doctor;
  if(!landing){
    const label=document.createElement('label');label.className='font-label text-label-md text-light-primary';label.textContent='Giờ tư vấn mô phỏng';
    const select=document.createElement('select');select.id=prefix+'-slot';select.required=true;select.className=field('treatment').className;
    select.add(new Option('Chọn khung giờ demo',''));allowedSlots.forEach(s=>select.add(new Option(s,s)));label.append(select);
    date.parentElement.after(label);select.addEventListener('change',()=>{slot=select.value;save();});
  }
  const notice=document.createElement('p');notice.className='demo-notice';notice.textContent='Bản demo tương tác. Các khung giờ là dữ liệu mô phỏng, không phải lịch trống thực tế của phòng khám. Không có thông tin nào được gửi đi.';form.prepend(notice);
  let error=$(prefix+'-error');if(!error){error=document.createElement('p');error.id=prefix+'-error';error.className='booking-error hidden';error.setAttribute('role','alert');form.append(error);}
  function fail(text,el){error.textContent=text;error.classList.remove('hidden');el?.focus();return false;}
  function validFields(keys){for(const key of keys){const el=field(key);if(el&&!el.checkValidity())return fail('Vui lòng kiểm tra và điền đầy đủ thông tin bắt buộc.',el);}return true;}
  function validateFirst(){return validFields(['concern','treatment','branch','doctor']);}
  function validateDate(){if(!date.value||date.value<today())return fail('Vui lòng chọn ngày tư vấn từ hôm nay trở đi.',date);if(!allowedSlots.includes(slot))return fail('Vui lòng chọn khung giờ mô phỏng.',field('slot')||document.querySelector('.slot-btn'));return true;}
  function validatePersonal(){
    const name=field('name'),phone=field('phone');
    if(name.value.trim().length<2||!/^\p{L}[\p{L}\p{M}\s.'’\-]+$/u.test(name.value.trim()))return fail('Vui lòng nhập họ tên hợp lệ (ít nhất 2 ký tự).',name);
    if(!/^(?:0[35789]\d{8}|\+84[35789]\d{8})$/.test(phone.value.replace(/[\s().-]/g,'')))return fail('Vui lòng nhập số điện thoại Việt Nam hợp lệ.',phone);
    if(!validFields(['email','consent']))return false;return true;
  }
  const originalGo=window.goToStep;
  if(landing){
    window.selectedSlot='';
    const selectSlot=window.selectTimeSlot;
    window.selectTimeSlot=(btn,value)=>{slot=value.slice(0,5);selectSlot(btn,value);document.querySelectorAll('.slot-btn').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));save();};
    window.goToStep=next=>{
      if(next>step){if(!validateFirst())return;if(next>=3&&!validateDate())return;}
      error.classList.add('hidden');originalGo(next);step=next;save();
      // Keep a validation message visible even when the original step hides it.
      $('step-'+next).append(error);
    };
    const goBooking=()=>{window.goToStep(1);$('booking').scrollIntoView({behavior:'smooth'});};
    window.selectTreatmentForBooking=value=>{selectTreatment(value);goBooking();};
    window.selectDoctorForBooking=value=>{field('doctor').value=value;save();goBooking();};
    window.selectBranchForBooking=value=>{field('branch').value=value;save();goBooking();};
    const concern=window.selectConcern;window.selectConcern=(...args)=>{concern(...args);save();};
  }
  window.bookService=value=>{selectTreatment(value);$('booking-pricing').scrollIntoView({behavior:'smooth'});};
  // Each detail page defaults to its own treatment; other pages restore shared selections.
  const current=Object.entries(window.treatmentRoutes||{}).find(([,route])=>route===location.pathname)?.[0];
  const initial=current||state.treatment;
  if(initial){const option=[...field('treatment').options].find(o=>canonical(o.value)===initial);if(option)field('treatment').value=option.value;else if(initial.startsWith('combo:')){const option=new Option(initial.slice(6),initial.slice(6));field('treatment').add(option);field('treatment').value=option.value;}}
  function clearSlots(){slot='';if(landing){window.selectedSlot='';document.querySelectorAll('.slot-btn').forEach(b=>{b.className='slot-btn rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface py-2.5 font-label text-label-md';b.setAttribute('aria-pressed','false');});}else field('slot').value='';}
  clearSlots();if(allowedSlots.includes(state.slot)){slot=state.slot;if(landing){const btn=[...document.querySelectorAll('.slot-btn')].find(b=>b.textContent.trim()===slot);if(btn)window.selectTimeSlot(btn,slot);}else field('slot').value=slot;}
  date.addEventListener('change',()=>{clearSlots();save();});
  form.noValidate=true;
  form.addEventListener('change',save);
  function submit(e){
    e.preventDefault();
    if(!validateFirst()){if(landing){originalGo(1);step=1;$('step-1').append(error);}return;}
    if(!validateDate()){if(landing){originalGo(2);step=2;$('step-2').append(error);}return;}
    if(!validatePersonal())return;
    error.classList.add('hidden');
    if(landing){['step-1','step-2','step-3'].forEach(id=>$(id).classList.add('hidden'));$('step-confirm').classList.remove('hidden');$('bk-confirm-details').textContent=message;}
    else {const success=field('success');success.textContent=message;success.classList.remove('hidden');success.setAttribute('tabindex','-1');success.focus();}
    save();
  }
  // Remove original handlers to ensure a single validated submission path.
  form.removeAttribute('onsubmit');form.addEventListener('submit',submit);
  window.submitBooking=window.submitDetailBooking=window.submitResultsBooking=window.submitPricingBooking=submit;
  function reset(){form.reset();clearSlots();date.value=today();date.min=today();error.classList.add('hidden');field('success')?.classList.add('hidden');try{sessionStorage.removeItem(storageKey);}catch{}if(landing){originalGo(1);step=1;$('step-1').append(error);$('concern-recommendation').classList.add('hidden');document.querySelectorAll('.concern-card').forEach(c=>c.classList.remove('border-light-primary','bg-light-primary-container/60'));}else if(current){const o=[...field('treatment').options].find(o=>canonical(o.value)===current);if(o)field('treatment').value=o.value;}}
  window.resetBooking=reset;
  if(!landing){const button=document.createElement('button');button.type='button';button.className='font-label text-label-md text-light-primary py-2';button.textContent='Đặt lịch mới / Xóa thông tin';button.addEventListener('click',reset);form.append(button);}
  if(landing){$('step-1').append(error);}
})();
