'use strict';
const services = [
  ['competency-1.svg','Разработка','Новые возможности и развитие Drupal-сайтов'],
  ['competency-2.svg','Поддержка','Исправление ошибок и сопровождение'],
  ['competency-3.svg','Интеграции','Связь сайта с внешними сервисами'],
  ['competency-4.svg','Оптимизация','Повышение скорости работы сайта'],
  ['competency-5.svg','Безопасность','Обновления и защита проекта'],
  ['competency-6.svg','Миграция','Перенос данных и обновление платформы'],
  ['competency-7.svg','Консультации','Экспертная помощь по Drupal'],
  ['competency-8.svg','Администрирование','Мониторинг и контроль сайта']
];
const supportItems = [
  ['Постановка задач по Email','Принимаем обращения, уточняем требования и планируем выполнение.'],
  ['Система Helpdesk','Удобная работа с заявками и отслеживание статуса задач.'],
  ['Расширенная техническая поддержка','Поддерживаем стабильную работу и развиваем проект.'],
  ['Персональный менеджер проекта','Помогаем организовать коммуникацию и приоритеты.'],
  ['Удобные способы оплаты','Согласовываем прозрачные условия сотрудничества.'],
  ['Работаем с 1С и API','Реализуем интеграции с внешними системами.'],
  ['Услуги специалистов','Подключаем специалистов под задачи проекта.'],
  ['Гибкая работа с командой','Подстраиваем процесс под особенности вашего бизнеса.']
];
document.querySelector('#service-grid').innerHTML = services.map(([icon,title,desc]) => `<article class="service"><img src="img/${icon}" alt=""><h3>${title}</h3><p>${desc}</p></article>`).join('');
document.querySelector('#support-grid').innerHTML = supportItems.map(([title,desc],i) => `<article class="support-card"><span class="num">${String(i+1).padStart(2,'0')}.</span><h3>${title}</h3><p>${desc}</p></article>`).join('');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => { const opened = navLinks.classList.toggle('active'); menuToggle.setAttribute('aria-expanded',String(opened)); });
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {navLinks.classList.remove('active');menuToggle.setAttribute('aria-expanded','false');}));
document.querySelectorAll('.drop-trigger').forEach(button => button.addEventListener('click', () => {const opened=button.parentElement.classList.toggle('open');button.setAttribute('aria-expanded',String(opened));}));
const reviews = [
  ['Команда внимательно относится к задачам и помогает развивать проект. Ценим профессиональный подход и оперативную обратную связь.','Отзыв клиента'],
  ['Удобно, когда есть команда, которая разбирается в Drupal и может быстро подключиться к техническим вопросам.','Отзыв о поддержке'],
  ['Благодарим за помощь в развитии сайта и качественную коммуникацию на всех этапах работы.','Отзыв о сотрудничестве']
];
let reviewIndex=0;
function renderReview(){document.querySelector('#review-text').textContent=reviews[reviewIndex][0];document.querySelector('#review-author').textContent=reviews[reviewIndex][1];document.querySelector('#review-count').textContent=`${String(reviewIndex+1).padStart(2,'0')} / ${String(reviews.length).padStart(2,'0')}`;}
document.querySelector('#review-prev').addEventListener('click',()=>{reviewIndex=(reviewIndex+reviews.length-1)%reviews.length;renderReview();});
document.querySelector('#review-next').addEventListener('click',()=>{reviewIndex=(reviewIndex+1)%reviews.length;renderReview();});
const form=document.querySelector('#contact-form');
const status=document.querySelector('#form-status');
const submit=form.querySelector('button[type="submit"]');
form.addEventListener('submit',async event=>{
 event.preventDefault();
 if(!form.reportValidity())return;
 const phone=form.elements.phone.value.trim();
 if(!/^[+\d\s()\-]{7,20}$/.test(phone)){status.textContent='Проверьте номер телефона.';return;}
 submit.disabled=true;submit.textContent='Отправляем…';status.textContent='';
 const data={name:form.elements.name.value.trim(),phone,email:form.elements.email.value.trim(),message:form.elements.message.value.trim()};
 try{
  const response=await fetch('https://formcarry.com/s/R9Z0DxClzEq',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
  if(!response.ok)throw new Error('HTTP '+response.status);
  status.textContent='Спасибо! Заявка отправлена.';form.reset();
 }catch(error){status.textContent='Не удалось отправить заявку. Попробуйте ещё раз.';console.error('Form submission failed:',error);}
 finally{submit.disabled=false;submit.textContent='Оставить заявку';}
});
