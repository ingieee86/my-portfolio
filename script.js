const nav=document.querySelector('.main-nav');
const burger=document.querySelector('.burger');
burger.addEventListener('click',()=>{const open=burger.getAttribute('aria-expanded')!=='true';burger.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);document.body.classList.toggle('menu-open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===button));document.querySelectorAll('.project').forEach(project=>{project.hidden=button.dataset.filter!=='all'&&project.dataset.kind!==button.dataset.filter})}));
const cases={
 sacivi:{url:'https://sacivi-restaurant.vercel.app',kicker:'01 / WEB DESIGN + DEVELOPMENT',title:'САЦИВИ — сайт грузинского ресторана',description:'Полноценный демонстрационный сайт грузинского ресторана: авторский визуальный стиль, адаптивная версия, меню с категориями и фотографиями блюд, интерактивная корзина и форма бронирования. Все сценарии работают в демо-режиме: заказы и брони не отправляются.',facts:[['Задача','Создать презентацию ресторана онлайн'],['Решение','Адаптивный сайт на Next.js'],['Фокус','UI/UX, меню, интерактивность'],['Формат','Демо-проект для портфолио']],status:'САЙТ ОПУБЛИКОВАН · ДЕМО'},
 bot:{kicker:'02 / TELEGRAM',title:'Order Bot — бот для заказов',description:'Демонстрационная концепция Telegram-бота для приёма заказов: меню, выбор действия и оформление заявки. Это сценарий интерфейса, а не запущенный Telegram-бот.',facts:[['Задача','Упростить приём обращений'],['Решение','Диалоговый сценарий'],['Фокус','Логика бота, UX'],['Формат','Концепт']],status:'КОНЦЕПТ'},
 flow:{kicker:'03 / AUTOMATION',title:'Lead Flow — обработка заявок',description:'Концепция процесса автоматизации: заявка поступает из формы, проходит обработку, а ответственному отправляется уведомление. Схема показывает идею будущей интеграции.',facts:[['Задача','Не терять заявки'],['Решение','Сценарий обработки'],['Фокус','Интеграции'],['Формат','Концепт схемы']],status:'КОНЦЕПТ'}
};
const modal=document.querySelector('#case-modal');
document.querySelectorAll('.project-open').forEach(button=>button.addEventListener('click',()=>{const item=cases[button.dataset.case];document.querySelector('#modal-kicker').textContent=item.kicker;document.querySelector('#modal-title').textContent=item.title;document.querySelector('#modal-description').textContent=item.description;document.querySelector('#modal-facts').innerHTML=item.facts.map(([key,value])=>`<div><small>${key}</small>${value}</div>`).join('');document.querySelector('#modal-status').textContent=item.status;const liveLink=document.querySelector('#modal-live-link');liveLink.hidden=!item.url; if(item.url)liveLink.href=item.url;modal.showModal()}));
document.querySelector('.modal-close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
const progress=document.querySelector('.scroll-progress');
function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%'}
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();

// Заявка открывает личный чат Telegram с подготовленным сообщением.
const requestForm=document.querySelector('#project-request');
requestForm.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(requestForm);
  const message=[
    'Здравствуйте! Хочу оставить заявку с сайта-портфолио.',
    `Имя: ${data.get('name')}`,
    `Контакт для ответа: ${data.get('contact')}`,
    `Направление: ${data.get('project-type')}`,
    `Задача: ${data.get('details')}`
  ].join('\n');
  const telegramUrl='https://t.me/yudokoy?text='+encodeURIComponent(message);
  window.open(telegramUrl,'_blank','noopener,noreferrer');
});
