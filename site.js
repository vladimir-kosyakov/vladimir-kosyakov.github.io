'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const files={};
const asset=n=>files[n]||'./media/'+n;
const img=n=>asset(n+'.webp');
const arrow=(cl='up')=>'<svg aria-hidden="true" class="'+cl+'"><use href="#arr"/></svg>';
const star='<svg aria-hidden="true"><use href="#star"/></svg>';
const projects=[
 {id:'burgundy',title:'Бордо',type:'Студийная нейрофотосессия',cover:['b2'],intro:'Восемь кадров с одним костюмом. Я выбрал тёмный фон и направленный свет, чтобы на границе бордового и чёрного читались силуэт, фактура ткани и блеск металла.',
 blocks:[['wide','cover|Бордо. Студийный портрет'],['even','b1|Силуэт в полный рост','b2|Складки на брюках в положении сидя'],['note','Взгляд и жест','От общего плана я перешёл к портрету. Смена ракурса открывает линию плеча, а тень от волос каждый раз по-другому обрамляет лицо.'],['three','b5|Свет на лице','b6|Линия плеча','b8|Портрет с опорой на руку'],['even','b7|Низкая точка съёмки','b3|Пояс, ткань и пуговицы']]},
 {id:'denim',title:'Три образа',type:'Джинсы / Лукбук',cover:['j20'],intro:'Как показать посадку одной пары джинсов с разной обувью? Я собрал три образа и для каждого подобрал позу, в которой видно, что происходит с длиной и складками денима.',
 blocks:[['three','j11|Белая футболка и кеды','j16|Свитер и ботильоны','j20|Голубая рубашка и туфли'],['note','С чего всё началось','По исходным фотографиям я сверял цвет, прямой крой, пояс и форму карманов. В кадре на лестнице видна полная длина брючины, на стуле хорошо читаются складки у колена.'],['contain','j7|Исходная посадка','j8|Пояс и карман крупным планом']]},
 {id:'song',title:'Одна песня',type:'AirPods Max / Видеоконцепт',cover:['mono','song'],intro:'Я представил, как музыка меняет привычную дорогу домой. Пока героиня идёт по делам, город остаётся чёрно-белым. Она надевает наушники, и в кадр возвращается цвет.',
 blocks:[['movie'],['note','Смена настроения','Один и тот же крупный план связывает две части ролика. В финале я возвращаюсь к будильнику и наушникам на тумбочке, чтобы история замкнулась.'],['','mono|До первого звука','song|Музыка возвращает цвет'],['note','Раскадровка','Сначала я разделил историю на две части по 15 секунд, затем определил планы и точки перехода.'],['','f8|Первая часть','f9|Вторая часть']]},
 {id:'sunset',title:'Линия заката',type:'Худи / Рекламная концепция',cover:['h5'],intro:'На принте худи солнце уходит за волнистый горизонт. Я продолжил линии рисунка в изгибах песчаных дюн и повторил цвет солнца в закатном свете.',
 blocks:[['','h5|Закат в дюнах'],['note','Две световые схемы','В студии видны оттенок ткани и детали кроя. В пустыне тот же образ работает как рекламный сюжет. Связующим элементом в обеих сериях остаётся принт.'],['even','h137|Мягкий студийный свет','h139|Тёплый контровой свет'],['even','h73|Линии принта','h115|Рисунок на фоне дюн'],['note','От идеи к обложке','Для студийной версии я оставил светлый фон и простые пиктограммы. В закатной версии вынес заголовок на небо и освободил центр для фигуры.'],['','h50|Студийная обложка','h92|Обложка с дюнами'],
 ['process'],
 ['note','Выбор модели','Для первой пробы я собрал четыре типажа. Выбрал вторую модель с веснушками и волнистыми волосами. Тёплый оттенок волос перекликается с солнцем на принте.'],
 ['casting','casting|Четыре варианта для серии','choice|Модель № 2. Опорный портрет'],
 ['note','Худи отдельно','Сначала я подготовил изображение самого худи. Затем собрал лист с видами спереди, сзади и сбоку. Вынес крупно принт, капюшон, карман и манжету, чтобы сверять эти детали в каждом новом кадре.'],
 ['pattern','garment|Худи цвета айвори','pattern|Четыре ракурса и четыре детали'],
 ['note','План съёмки','Для общих планов я наметил шесть положений модели. Отдельно собрал девять портретных ракурсов, чтобы сверять черты лица и причёску при поворотах головы, со спущенным и поднятым капюшоном.'],
 ['boards','turns|Силуэт и посадка','portraits|Повороты головы и крупные планы']]},
 {id:'tideline',title:'TIDELINE',type:'Парфюм / Предметная съёмка',cover:['tideline-cover'],intro:'Изгиб стекла на флаконе напомнил мне волну. Я повторил эту линию в четырёх кадрах, от тонкой полоски пены на песке до волны, которая подхватывает флакон.',
 blocks:[['tideline-view','tideline-1|Флакон на камне в закатном свете'],
 ['note','Стекло и металл','На мокром песке свет проходит сквозь флакон и рисует узор в его тени. В макрокадре видны тонкие штрихи на матовой крышке и отражения в каплях воды. После AI-генерации я доработал серию в Photoshop.'],
 ['tideline-pair','tideline-2|Свет на мокром песке','tideline-3|Капли на стекле и фактура крышки'],
 ['tideline-view','tideline-4|Флакон на гребне волны']]},
 {id:'fishing',title:'Дикая рыбалка',type:'Выставочный баннер / Графический дизайн',cover:['banner'],intro:'Из одной групповой фотографии я собрал выставочный баннер площадью 22,5 м². Участников турнира разместил по краям, чтобы название и логотип оставались видны издалека.',
 blocks:[['stand'],['note','От фотографии к макету','Я отделил участников от фона, собрал две группы вокруг логотипа и выровнял освещение на лицах. Вдоль нижнего края добавил брызги воды.'],
 ['pair','original|Исходная фотография','banner|Фрагмент левой части баннера'],
 ['note','Масштаб в пикселях','На схеме оба изображения показаны в одном масштабе. Весь исходный снимок занимает лишь десятую часть ширины готового макета.'],
 ['scale']]}
];
const featured=[['cover','burgundy'],['j20','denim'],['tideline-cover','tideline']];
$('.headline sup').textContent='('+String(projects.length).padStart(2,'0')+')';
let current=0,photos=[],active=0,homeTitle=document.title;
const dialog=$('#viewer');
$('#backdrop').innerHTML=featured.map(([n],i)=>'<img alt="" class="slide s'+i+'" fetchpriority="'+(i?'low':'high')+'" src="'+img(n)+'">').join('');
function showSlide(i){
 current=(i+featured.length)%featured.length;
 all('.slide').forEach((x,j)=>x.classList.toggle('on',j===current));
 const p=projects.find(p=>p.id===featured[current][1]);
 $('#count').textContent='0'+(current+1);
 $('.meter').style.setProperty('--step',current*100+'%');
 $('#featured').href='#'+p.id;
 $('#featured').innerHTML=p.title+arrow();
}
showSlide(0);
$('#prev').onclick=()=>showSlide(current-1);
$('#next').onclick=()=>showSlide(current+1);
const cue=(el,fn)=>{let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)fn(Math.sign(dx))},{passive:true})};
cue($('#hero'),d=>showSlide(current+d));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
window.addEventListener('scroll',()=>{if(!reduced.matches&&!$('#top').hidden&&scrollY<=innerHeight)$('#backdrop').style.transform='translateY('+Math.min(scrollY*.16,innerHeight*.22)+'px)'},{passive:true});
$('#cards').innerHTML=projects.map(p=>'<a class="card card-'+p.id+'" href="#'+p.id+'"><div class="frame cover-'+p.id+(p.cover.length>1?' split':'')+'">'+p.cover.map(f=>'<img alt="" loading="lazy" src="'+img(f)+'">').join('')+'</div><div class="caption"><h3>'+p.title+'</h3>'+arrow()+'</div><span class="tag">'+p.type+'</span></a>').join('');
function block([mode,...args]){
 if(mode==='movie')return '<div class="film"><video playsinline controls preload="none" aria-label="Одна песня, 30 секунд" poster="'+img('song')+'" src="'+asset('song.mp4')+'"></video></div>';
 if(mode==='note')return '<div class="interlude"><h3>'+args[0]+'</h3><p>'+args[1]+'</p></div>';
 if(mode==='process')return '<div class="process"><span class="label">'+star+'За кадром</span><h2>Как создавалась <em>серия</em></h2></div>';
 if(mode==='stand'){
 const n=photos.push(['banner','Полный макет баннера'])-1;
 return `<section class="stand" aria-label="Сравнение высоты баннера с ростом человека">
 <div class="ruler"><span>9 м</span></div>
 <div class="mock"><div class="heightmark"><span>2,5 м</span></div>
 <button class="photo" data-id="${n}" aria-label="Посмотреть баннер целиком"><img src="${img('banner')}" alt="Баннер турнира «Дикая рыбалка»"></button>
 <svg class="man" viewBox="0 0 56 180" role="img" aria-label="Человек ростом 1,8 метра"><ellipse cx="28" cy="12" rx="9.4" ry="12"/><path d="M22 20v6L9 31Q5 33 5 40L2 77l-2 17 4 6 3-1 1-9 5-26 1 23-1 14 4 34 2 36-6 6v3h13l2-66 3 66h13v-3l-6-6 2-36 4-34-2-14 1-23 5 26 1 9 3 1 4-6-2-17-3-37q0-7-4-9l-13-5v-6z"/></svg></div>
 <div class="floor"><span>Баннер на стенде</span><span>1,8 м</span></div></section>`;
 }
 if(mode==='scale')return `
 <div class="pixels">
 <div class="scale-head"><div>Исходное фото<strong>2 567 × 1 444 px</strong></div><div>Макет для печати<strong>25 500 × 6 500 px</strong></div></div>
 <div class="scale-visual"><img src="${img('original')}" alt="Исходник в масштабе макета"><img src="${img('banner')}" alt="Размер макета в том же масштабе"></div>
 <div class="scale-foot"><span><b>в 9,9</b> раза шире</span><span><b>в 4,5</b> раза выше</span><span><b>в 44,7</b> раза больше пикселей</span></div>
 </div>`;
 return '<div class="row '+mode+'">'+args.map(a=>{let [file,alt]=a.split('|'),i=photos.push([file,alt])-1;return '<figure><button class="photo" data-id="'+i+'" aria-label="Увеличить фото. '+alt+'"><img src="'+img(file)+'" alt="'+alt+'" loading="'+(i<3?'eager':'lazy')+'"></button><figcaption>'+alt+'</figcaption></figure>'}).join('')+'</div>';
}
function lightbox(index){
 active=(index+photos.length)%photos.length;let [id,alt]=photos[active];
 $('#large').src=img(id);$('#large').alt=alt;$('#alt').textContent=alt;$('#number').textContent=(active+1)+' / '+photos.length;
 if(!dialog.open)dialog.showModal();
}
$('#close').onclick=()=>dialog.close();
$('#after').onclick=()=>lightbox(active+1);$('#before').onclick=()=>lightbox(active-1);
cue(dialog,d=>lightbox(active+d));
function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 let d=({'ArrowRight':1,'ArrowLeft':-1})[e.key];if(!d)return;
 if(dialog.open)lightbox(active+d);
 else if(!$('#top').hidden&&scrollY<innerHeight*.6)showSlide(current+d);
});
function render(h,animate=false){
 if(dialog.open)dialog.close();menu(false);
 let i=projects.findIndex(p=>p.id===h),page=$('#case'),p=projects[i],home=$('#top'),wasHome=!home.hidden;
 document.body.classList.toggle('inner',!!p);
 page.hidden=!p;home.hidden=!!p;
 page.replaceChildren();photos=[];
 if(p){
 let next=projects[(i+1)%projects.length];
 document.title=p.title+' · Владимир Косяков';
 page.innerHTML='<a class="return" href="#works">'+arrow('left')+' Все проекты</a><h2>'+p.title+'</h2><div class="story"><div class="label">'+star+p.type+'</div><p>'+p.intro+'</p></div>'+p.blocks.map(block).join('')+'<a class="forward" href="#'+next.id+'"><span class="step">Следующий проект</span><div class="caption"><h3>'+next.title+'</h3>'+arrow('right')+'</div></a>';
 all('.photo').forEach(el=>el.onclick=()=>lightbox(+el.dataset.id));
 scrollTo(0,0);
 }else{
 document.title=homeTitle;
 let el=document.getElementById(h)||home;
 el.scrollIntoView({behavior:animate&&wasHome&&!reduced.matches?'smooth':'instant'});
 }
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>render(location.hash.slice(1),true));
document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();render(a.hash.slice(1),true)}});
$('#back').onclick=()=>scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
render(location.hash.slice(1));
