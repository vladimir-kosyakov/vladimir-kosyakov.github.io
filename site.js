
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const asset=n=>'./media/'+(n==='card-tideline-cover.webp'?'tideline-cover.webp':n)+'?v=261231-110';
const img=n=>asset(n+'.webp');
const arrow=(cl='up')=>'<svg aria-hidden="true" class="'+cl+'"><use href="#arr"/></svg>';
const star='<svg aria-hidden="true"><use href="#star"/></svg>';
// Эти обработчики ограничивают действия интерфейса. В файл входят только веб-копии фото.
for(const name of ['contextmenu','dragstart','selectstart','copy','cut']){
 document.addEventListener(name,event=>event.preventDefault(),{capture:true,passive:false});
}
function avoidExtraTab(event){
 const link=event.target.closest?.('a');
 if(link && (event.button===1||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)){
  event.preventDefault();event.stopImmediatePropagation();
 }
}
for(const name of ['click','auxclick','mousedown'])document.addEventListener(name,avoidExtraTab,true);
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&['KeyS','KeyP','KeyC','KeyX','KeyA'].includes(e.code))e.preventDefault();
 if(e.key==='Enter'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)&&e.target.closest?.('a'))e.preventDefault();
},true);

const projects=[{"id":"burgundy","title":"Бордо","type":"Студийная нейрофотосессия","cover":["b2"],"intro":"Восемь кадров с одним костюмом. Я выбрал тёмный фон и направленный свет, чтобы на границе бордового и чёрного читались силуэт, фактура ткани и блеск металла.","blocks":[["panorama","cover|Бордо. Студийный портрет"],["portraits","b1|Силуэт в полный рост","b2|Складки на брюках в положении сидя"],["portraits trio","b5|Свет на лице","b6|Линия плеча","b8|Портрет с опорой на руку"],["portraits","b7|Низкая точка съёмки","b3|Пояс, ткань и пуговицы"]]},{"id":"denim","title":"Три образа","type":"Джинсы / Лукбук","cover":["j20"],"intro":"Как показать посадку одной пары джинсов с разной обувью? Я собрал три образа и для каждого подобрал позу, в которой видно, что происходит с длиной и складками денима.","blocks":[["three","j11|Белая футболка и кеды","j16|Свитер и ботильоны","j20|Голубая рубашка и туфли"],["note","С чего всё началось","По исходным фотографиям я сверял цвет, прямой крой, пояс и форму карманов. В кадре на лестнице видна полная длина брючины, на стуле хорошо читаются складки у колена."],["contain","j7|Исходная посадка","j8|Пояс и карман крупным планом"]]},{"id":"song","title":"Одна песня","type":"AirPods Max / Видеоконцепт","cover":["mono","song"],"intro":"Я представил, как музыка меняет привычную дорогу домой. Пока героиня идёт по делам, город остаётся чёрно-белым. Она надевает наушники, и в кадр возвращается цвет.","blocks":[["movie"],["note","Смена настроения","Один и тот же крупный план связывает две части ролика. В финале я возвращаюсь к будильнику и наушникам на тумбочке, чтобы история замкнулась."],["","mono|До первого звука","song|Музыка возвращает цвет"],["note","Раскадровка","Сначала я разделил историю на две части по 15 секунд, затем определил планы и точки перехода."],["","f8|Первая часть","f9|Вторая часть"]]},{"id":"sunset","title":"Линия заката","type":"Худи / Рекламная концепция","cover":["h5"],"intro":"На принте худи солнце уходит за волнистый горизонт. Я продолжил линии рисунка в изгибах песчаных дюн и повторил цвет солнца в закатном свете.","blocks":[["","h5|Закат в дюнах"],["note","Две световые схемы","В студии видны оттенок ткани и детали кроя. В пустыне тот же образ работает как рекламный сюжет. Связующим элементом в обеих сериях остаётся принт."],["even","h137|Мягкий студийный свет","h139|Тёплый контровой свет"],["even","h73|Линии принта","h115|Рисунок на фоне дюн"],["note","От идеи к обложке","Для студийной версии я оставил светлый фон и простые пиктограммы. В закатной версии вынес заголовок на небо и освободил центр для фигуры."],["","h50|Студийная обложка","h92|Обложка с дюнами"],["process"],["note","Выбор модели","Для первой пробы я собрал четыре типажа. Выбрал вторую модель с веснушками и волнистыми волосами. Тёплый оттенок волос перекликается с солнцем на принте."],["casting","casting|Четыре варианта для серии","choice|Модель № 2. Опорный портрет"],["note","Худи отдельно","Сначала я подготовил изображение самого худи. Затем собрал лист с видами спереди, сзади и сбоку. Вынес крупно принт, капюшон, карман и манжету, чтобы сверять эти детали в каждом новом кадре."],["pattern","garment|Худи цвета айвори","pattern|Четыре ракурса и четыре детали"],["note","План съёмки","Для общих планов я наметил шесть положений модели. Отдельно собрал девять портретных ракурсов, чтобы сверять черты лица и причёску при поворотах головы, со спущенным и поднятым капюшоном."],["boards","turns|Силуэт и посадка","portraits|Повороты головы и крупные планы"]]},{"id":"tideline","title":"TIDELINE","type":"Парфюм / Предметная съёмка","cover":["tideline-cover"],"intro":"Изгиб стекла на флаконе напомнил мне волну. Я повторил эту линию в четырёх кадрах, от тонкой полоски пены на песке до волны, которая подхватывает флакон.","blocks":[["tideline-view","tideline-1|Флакон на камне в закатном свете"],["note","Стекло и металл","На мокром песке свет проходит сквозь флакон и рисует узор в его тени. В макрокадре видны тонкие штрихи на матовой крышке и отражения в каплях воды. После AI-генерации я доработал серию в Photoshop."],["tideline-pair","tideline-2|Свет на мокром песке","tideline-3|Капли на стекле и фактура крышки"],["tideline-view","tideline-4|Флакон на гребне волны"]]},{"id":"fishing","title":"Дикая рыбалка","type":"Выставочный баннер / Графический дизайн","cover":["banner"],"intro":"Из одной групповой фотографии я собрал выставочный баннер площадью 22,5 м². Участников турнира разместил по краям, чтобы название и логотип оставались видны издалека.","blocks":[["stand"],["note","От фотографии к макету","Я отделил участников от фона, собрал две группы вокруг логотипа и выровнял освещение на лицах. Вдоль нижнего края добавил брызги воды."],["pair","original|Исходная фотография","banner|Фрагмент левой части баннера"],["note","Масштаб в пикселях","На схеме оба изображения показаны в одном масштабе. Весь исходный снимок занимает лишь десятую часть ширины готового макета."],["scale"]]},{"id":"north-wind","title":"Северный ветер","type":"Ветровка / Побережье","cover":["N6"],"intro":"Красная ветровка выделяется на фоне серых скал даже на общем плане. Я начал с панорамы и постепенно приблизился к модели, пока в кадре не остались только ткань, молния и капли дождя.","blocks":[["panorama","N1|На краю скалы"],["portraits","N3|Шаг навстречу ветру","N4|У базальтовых скал"],["portraits trio","N5|Портрет на ветру","N6|Капюшон под дождём","N2|Капли на рукаве"]]},{"id":"city-rhythm","title":"Городской ритм","type":"Брючный костюм / Город","cover":["C2"],"intro":"Для светло-жёлтого костюма я выбрал строгую архитектуру и полуденное солнце. Ступени задают ритм шагу, а по движению широких брюк видно, как ложится ткань.","blocks":[["panorama","C3|Подъём по ступеням"],["portraits","C2|Костюм в положении сидя","C1|Портрет в боковом свете"],["portraits trio","C5|Костюм в полный рост","C4|Фактура ткани и кожа сумки","C7|Линия спинки"],["panorama","C6|Длинная тень на площади"],["finale","C8|Против солнца"]]},{"id":"quiet-morning","title":"Тихое утро","type":"Трикотаж / Интерьер","cover":["Q1"],"intro":"У окна встречаются две фактуры. На объёмной вязке свитера свет задерживается в каждой петле, а по гладкому атласу юбки проходит широкой полосой.","blocks":[["panorama","Q2|Утренний свет у окна"],["portraits","Q1|Чашка в ладонях","Q3|Портрет у окна"],["portraits trio","Q4|Вязка и атлас","Q5|Силуэт со спины","Q6|Юбка в движении"]]},{"id":"vanta","title":"VANTA","type":"Рекламный CGI-фильм / 22 с","cover":["vanta-cover"],"intro":"Для вымышленной марки VANTA я превратил часовой механизм в космическую станцию. Смоделировал часы и ремонтный аппарат в Blender, сравнил освещение в Unreal Engine и Cycles. Для финального рендера выбрал Cycles, а переход между масштабами скрыл за движением красной стрелки.","blocks":[["vantaFilm"],["filmLabel"],["stills","vf1|Подлёт к станции","vf2|Захват устанавливает рубин","vf3|Рубин в механизме станции","vf4|Красная стрелка над рубином","vf5|Часы VANTA"]]},{"id":"xt6","title":"XT-6 Elements","type":"Salomon / Предметная нейрофотосессия","cover":["xt6-cover"],"intro":"Для серии с Salomon XT-6 я выбрал каменистый берег. Мокрая галька повторяет рисунок протектора, а белая пена подчёркивает силуэт чёрных кроссовок. В пяти кадрах я показал пару с разных сторон, от общего плана до деталей шнуровки и подошвы.","blocks":[["panorama xt6-wide","xt6-1|Пара Salomon XT-6 на мокрых скалах у моря"],["portraits xt6-pair","xt6-2|Профиль кроссовка на фоне брызг","xt6-3|Вид сзади и отражение пары в воде"],["portraits xt6-pair","xt6-4|Вид сверху на шнуровку среди морской гальки","xt6-5|Рельеф протектора на фоне прибоя"]]}];
const byId=Object.fromEntries(projects.map(p=>[p.id,p]));
const galleryIds=["burgundy","north-wind","city-rhythm","quiet-morning","xt6"];
const sections=[["works","Все",["north-wind","city-rhythm","quiet-morning","vanta","burgundy","denim","sunset","song","tideline","xt6","fishing"]],["photos","Нейрофотосессии",["north-wind","city-rhythm","quiet-morning","burgundy"]],["lookbooks","Лукбуки и реклама",["denim","sunset"]],["video","Видео",["vanta","song"]],["product","Предметная съёмка",["xt6","tideline"]],["design","Дизайн",["fishing"]]];
projects.splice(0,projects.length,...sections[0][2].map(id=>byId[id]));
let selected='works',group=projects,fromCard='';

const two=n=>String(n).padStart(2,'0');
const play='<i class="play" aria-hidden="true"></i>';
function card(p){
 const v=p.id==='vanta',film=v||p.id==='song';
 const cover=p.cover.map(f=>'<img draggable="false" alt="" loading="lazy" src="'+img('card-'+f)+'">').join('');
 const badge=film?'<span class="time">'+play+(v?'00:22':'00:30')+'</span>':'';
 const copy=v?'<div class="vtitle"><span>CGI-фильм</span><h3>VANTA</h3><div>Время держит форму</div><strong>Смотреть проект '+arrow()+'</strong></div>':'';
 return '<a class="card card-'+p.id+'" href="#'+p.id+'"><div class="frame cover-'+p.id+(p.cover.length>1?' split':'')+'">'+cover+badge+copy+'</div>'+(v?'':'<div class="caption"><h3>'+p.title+'</h3>'+arrow()+'</div><span class="tag">'+p.type+'</span>')+'</a>';
}
function setGroup(id){
 const choice=sections.find(s=>s[0]===id)||sections[0];
 selected=choice[0];$('#works').dataset.view=selected;$('.headline h2').innerHTML=({"works":"Избранные <em>проекты</em>","photos":"Нейрофотосессии","video":"Видео","product":"Предметная <em>съёмка</em>","design":"Дизайн","lookbooks":"Лукбуки и <em>реклама</em>"})[selected];group=choice[2].map(id=>byId[id]);$('.headline sup').textContent='('+two(group.length)+')';
 $('#filters').innerHTML=sections.map(([key,name,list])=>'<a href="#'+key+'" '+(key===selected?'aria-current="true"':'')+'>'+name+'<sup>'+two(list.length)+'</sup></a>').join('');
 $('#cards').dataset.group=selected;
 $('#cards').innerHTML=group.map(card).join('');
}
setGroup('works');
$('#cards').addEventListener('click',e=>{const a=e.target.closest('a');if(a){fromCard=a.hash.slice(1);history.replaceState({restoreCard:fromCard},'')}});
const featured=[
 ['cover','burgundy','s0'],
 ['tideline-cover','tideline','s2'],
 ['N6','north-wind','portrait'],
 ['vanta-cover','vanta','watch']
];
const meter=$('.meter');
meter.lastChild.textContent=two(featured.length);
meter.style.setProperty('--total',featured.length);

let current=0,photos=[],active=0,homeTitle=document.title;
const dialog=$('#viewer');
$('#backdrop').innerHTML=featured.map(([n,,style],i)=>'<img draggable="false" alt="" class="slide '+style+'" fetchpriority="'+(i?'low':'high')+'" src="'+img('card-'+n)+'">').join('');
function showSlide(i){
 current=(i+featured.length)%featured.length;
 all('.slide').forEach((x,j)=>x.classList.toggle('on',j===current));
 const p=projects.find(p=>p.id===featured[current][1]);
 $('#count').textContent=two(current+1);
 meter.style.setProperty('--step',current*100+'%');
 $('#featured').href='#'+p.id;
 $('#featured').innerHTML=p.title+(p.id==='vanta'?' · Смотреть фильм':'')+arrow();
}
showSlide(0);
$('#prev').onclick=()=>showSlide(current-1);
$('#next').onclick=()=>showSlide(current+1);
const cue=(el,fn)=>{let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)fn(Math.sign(dx))},{passive:true})};
cue($('#hero'),d=>showSlide(current+d));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
window.addEventListener('scroll',()=>{if(!reduced.matches&&!$('#top').hidden&&scrollY<=innerHeight)$('#backdrop').style.transform='translateY('+Math.min(scrollY*.16,innerHeight*.22)+'px)'},{passive:true});

function block([mode,...args]){
 if(mode==='filmLabel')return '<div class="stills-head"><h3>Кадры из <em>фильма</em></h3><sup>(05)</sup></div>';
 if(mode==='vantaFilm')return '<div class="cinema"><video controlslist="nodownload noremoteplayback" disablepictureinpicture disableremoteplayback aria-label="VANTA. Время держит форму" controls playsinline preload="metadata" poster="'+img('vanta-poster')+'" src="'+asset('vanta.mp4')+'"></video></div>';
 if(mode==='movie')return '<div class="film"><video controlslist="nodownload noremoteplayback" disablepictureinpicture disableremoteplayback playsinline controls preload="none" aria-label="Одна песня, 30 секунд" poster="'+img('song')+'" src="'+asset('song.mp4')+'"></video></div>';
 if(mode==='note')return '<div class="interlude"><h3>'+args[0]+'</h3><p>'+args[1]+'</p></div>';
 if(mode==='process')return '<div class="process"><span class="label">'+star+'За кадром</span><h2>Как создавалась <em>серия</em></h2></div>';
 if(mode==='stand'){
 const n=photos.push(['banner','Полный макет баннера'])-1;
 return `<section class="stand" aria-label="Сравнение высоты баннера с ростом человека">
 <div class="ruler"><span>9 м</span></div>
 <div class="mock"><div class="heightmark"><span>2,5 м</span></div>
 <button class="photo" data-id="${n}" aria-label="Посмотреть баннер целиком"><img draggable="false" src="${img('banner')}" alt="Баннер турнира «Дикая рыбалка»"></button>
 <svg class="man" viewBox="0 0 56 180" role="img" aria-label="Человек ростом 1,8 метра"><ellipse cx="28" cy="12" rx="9.4" ry="12"/><path d="M22 20v6L9 31Q5 33 5 40L2 77l-2 17 4 6 3-1 1-9 5-26 1 23-1 14 4 34 2 36-6 6v3h13l2-66 3 66h13v-3l-6-6 2-36 4-34-2-14 1-23 5 26 1 9 3 1 4-6-2-17-3-37q0-7-4-9l-13-5v-6z"/></svg></div>
 <div class="floor"><span>Баннер на стенде</span><span>1,8 м</span></div></section>`;
 }
 if(mode==='scale')return `
 <div class="pixels">
 <div class="scale-head"><div>Исходное фото<strong>2 567 × 1 444 px</strong></div><div>Макет для печати<strong>25 500 × 6 500 px</strong></div></div>
 <div class="scale-visual"><img draggable="false" src="${img('original')}" alt="Исходник в масштабе макета"><img draggable="false" src="${img('banner')}" alt="Размер макета в том же масштабе"></div>
 <div class="scale-foot"><span><b>в 9,9</b> раза шире</span><span><b>в 4,5</b> раза выше</span><span><b>в 44,7</b> раза больше пикселей</span></div>
 </div>`;
 return '<div class="row '+mode+'">'+args.map(a=>{let [file,alt]=a.split('|'),i=photos.push([file,alt])-1;return '<figure><button class="photo" data-id="'+i+'" aria-label="Увеличить фото. '+alt+'"><img draggable="false" src="'+img(file)+'" alt="'+alt+'" loading="'+(i<3?'eager':'lazy')+'"></button>'+((mode==='stills'||$('#case').classList.contains('gallery'))?'':'<figcaption>'+alt+'</figcaption>')+'</figure>'}).join('')+'</div>';
}
function lightbox(index){
 active=(index+photos.length)%photos.length;let [id,alt]=photos[active];
 $('#number').textContent=two(active+1)+' / '+two(photos.length);
 if(!dialog.open)dialog.showModal();drawPhoto(id,alt);
}

$('#after').onclick=()=>lightbox(active+1);$('#before').onclick=()=>lightbox(active-1);



function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 let d=({'ArrowRight':1,'ArrowLeft':-1})[e.key];if(!d)return;
 if(dialog.open){e.preventDefault();lightbox(active+d)}
 else if(!$('#top').hidden&&scrollY<innerHeight*.6)showSlide(current+d);
});
function render(h,animate=false){
 if(dialog.open)dialog.close();menu(false);
 let i=projects.findIndex(p=>p.id===h),page=$('#case'),p=projects[i],home=$('#top'),wasHome=!home.hidden;
 document.body.classList.toggle('inner',!!p);
 page.classList.toggle('gallery',galleryIds.includes(h));page.hidden=!p;home.hidden=!!p;
 
 const lastVideo=page.querySelector('video');
 if(lastVideo){lastVideo.pause();lastVideo.removeAttribute('src');lastVideo.load()}
 if(!dialog.open){$('#large').removeAttribute('src')}
 page.replaceChildren();photos=[];
 if(p){
 if(!group.includes(p))setGroup('works');
 const next=group.length>1?group[(group.indexOf(p)+1)%group.length]:projects[(i+1)%projects.length];
 const backLabel=sections.find(s=>s[0]===selected)[1];
 fromCard=p.id;
 document.title=p.title+' · Владимир Косяков';
 page.innerHTML='<a class="return" href="#'+selected+'">'+arrow('left')+' '+(selected==='works'?'Все проекты':backLabel)+'</a><h2>'+p.title+'</h2><div class="story"><div class="label">'+star+p.type+'</div><p>'+p.intro+'</p></div>'+p.blocks.map(block).join('')+'<a class="forward" href="#'+next.id+'"><span class="step">Следующий проект</span><div class="caption"><h3>'+next.title+'</h3>'+arrow('right')+'</div></a>';
 $('.return').onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();history.pushState({restoreCard:p.id},'','#'+selected);render(selected)};all('.photo').forEach(el=>el.onclick=()=>lightbox(+el.dataset.id));
 scrollTo(0,0);
 }else{
 document.title=homeTitle;
 const section=sections.find(s=>s[0]===h);
 if(section&&selected!==h)setGroup(h);if(section&&selected!=='works')document.title=section[1]+' · Владимир Косяков';
 let el=section?$('#works'):document.getElementById(h)||home;
 if(!wasHome&&section&&fromCard&&group.includes(byId[fromCard])&&history.state?.restoreCard===fromCard){
 const card=$('.card-'+fromCard);if(card&&card.offsetTop-$('#works').offsetTop>innerHeight*.7){card.scrollIntoView({block:'center',behavior:'instant'});card.focus({preventScroll:true});fromCard='';return}}
 fromCard='';
 el.scrollIntoView({behavior:animate&&wasHome&&!reduced.matches?'smooth':'instant'});
 }
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>render(location.hash.slice(1),true));
document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();render(a.hash.slice(1),true)}});

const detailMap={"C1":[1920,2560],"C2":[1920,2560],"C3":[2560,1441],"C4":[1920,2560],"C5":[1920,2560],"C6":[2560,1441],"C7":[1920,2560],"C8":[1920,2560],"Q1":[1920,2560],"Q2":[2560,1441],"Q3":[1920,2560],"Q4":[1920,2560],"Q5":[1920,2560],"Q6":[1920,2560],"N1":[2560,1441],"N2":[1920,2560],"N3":[1920,2560],"N4":[1920,2560],"N5":[1920,2560],"N6":[1920,2560],"tideline-1":[2560,1441],"tideline-2":[2049,2560],"tideline-3":[2049,2560],"tideline-4":[2560,1441],"banner":[2560,656],"cover":[2560,2183],"b1":[1920,2560],"b2":[2034,2560],"b3":[2275,2560],"b5":[1920,2560],"b6":[2275,2560],"b7":[2100,2560],"b8":[2431,2560],"xt6-1":[2560,1441],"xt6-2":[2049,2560],"xt6-3":[2049,2560],"xt6-4":[2049,2560],"xt6-5":[2049,2560]};
const view=$('#viewport'),large=$('#large'),hi=$('#detail'),shot=$('#shot'),zoom=$('#zoom');
let loadingDetail=false,revision=0,displaySize=[0,0];
function returnToTop(){
 scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
 const target=document.querySelector('.inner .return')||document.querySelector('.logo');
 target.focus({preventScroll:true});
}
function backVisibility(){
 const on=window.scrollY>Math.min(innerHeight*.5,400);
 $('#back').classList.toggle('visible',on);
 $('#back').tabIndex=on?0:-1;
}
window.addEventListener('scroll',backVisibility,{passive:true});
window.addEventListener('resize',backVisibility);
$('#back').onclick=returnToTop;
backVisibility();
function resetDetail(){
 revision++;loadingDetail=false;hi.hidden=true;hi.width=hi.height=1;
 view.classList.remove('zoomed');view.scrollTo(0,0);zoom.setAttribute('aria-pressed','false');
 pointers.clear();gesture=null;scale=1;panX=panY=0;shot.style.visibility='hidden';large.style.visibility='visible';displaySize=[0,0];
}
async function drawPhoto(id,alt){
 resetDetail();const serial=revision;
 large.alt=alt;large.src=img(id);zoom.disabled=true;
 try{await large.decode()}catch{return}
 if(serial!==revision||!dialog.open)return;
 displaySize=[large.naturalWidth,large.naturalHeight];loadingDetail=!!detailMap[id];paintView();
 shot.style.visibility='visible';
 if(!reduced.matches&&large.animate)large.animate([{opacity:.15},{opacity:1}],{duration:165});
 if(!detailMap[id])return;
 const [w,h]=detailMap[id];
 hi.width=w;hi.height=h;
 const paint=hi.getContext('2d',{alpha:false});
 try{
  const tiles=await Promise.all(Array.from({length:9},async(_,i)=>{
   const t=new Image();t.src=img('part-'+id+'-'+i);await t.decode();return t;
  }));
  if(serial!==revision||!dialog.open)return;
  let y=0;
  for(let r=0;r<3;r++){
   let x=0;
   for(let c=0;c<3;c++){
    const t=tiles[r*3+c];paint.drawImage(t,x,y);x+=t.naturalWidth;
   }
   if(x!==w)throw Error('Размер ряда');
   y+=tiles[3*r].naturalHeight;
  }
  if(y!==h)throw Error('Размер кадра');
  hi.hidden=false;large.style.visibility='hidden';displaySize=[w,h];
 }catch(error){if(serial===revision){hi.hidden=true;console.warn(error)}}finally{if(serial===revision&&dialog.open){loadingDetail=false;paintView()}}
}

let scale=1,panX=0,panY=0,gesture=null;
const pointers=new Map(), limit=(x,m)=>Math.max(-m,Math.min(m,x));
function zoomLimits(){
 const [w,h]=displaySize;
 const {width:vw,height:vh}=view.getBoundingClientRect();
 const native=1/(window.devicePixelRatio||1);
 const fit=w&&h&&vw&&vh?Math.min(native,vw/w,vh/h):native;
 return {vw,vh,native,fit,max:native/fit};
}
function cap(value,max=zoomLimits().max){
 return Math.max(1,Math.min(max,value));
}
function paintView(){
 const [w,h]=displaySize;if(!w||!h)return;
 const {vw,vh,fit,native,max}=zoomLimits();
 if(!vw||!vh)return;
 scale=cap(scale,max);
 const k=scale===max?native:Math.min(native,fit*scale);
 const cw=w*k,ch=h*k;
 panX=limit(panX,Math.max(0,(cw-vw)/2));panY=limit(panY,Math.max(0,(ch-vh)/2));
 shot.style.width=w+'px';shot.style.height=h+'px';
 shot.style.transform='translate('+((vw-cw)/2+panX)+'px,'+((vh-ch)/2+panY)+'px) scale('+k+')';
 const on=scale>1.000001;
 view.classList.toggle('zoomed',on);
 view.classList.toggle('native-size',max===1);
 zoom.disabled=loadingDetail||max===1;
 zoom.setAttribute('aria-pressed',String(on));
 zoom.title=loadingDetail?'Подготовка фотографии':max===1?'Фотография уже в масштабе 100%':on?'Вписать в экран':'Увеличить до 100%';
 zoom.setAttribute('aria-label',zoom.title);
}
function localPoint(x,y){
 const box=view.getBoundingClientRect();return [x-box.x-box.width/2,y-box.y-box.height/2]
}
function zoomAt(s,x=0,y=0){
 const next=cap(s);
 if(next===scale)return;
 panX=x-(x-panX)*next/scale;panY=y-(y-panY)*next/scale;
 scale=next;paintView();
}
function toggleZoom(x=0,y=0){
 if(zoom.disabled)return;
 zoomAt(scale>1.000001?1:zoomLimits().max,x,y);
}
zoom.onclick=()=>toggleZoom();
function touchPair(){
 const [[x1,y1],[x2,y2]]=pointers.values();
 return [...localPoint((x1+x2)/2,(y1+y2)/2),Math.max(1,Math.hypot(x2-x1,y2-y1))];
}
view.addEventListener('pointerdown',e=>{
 if(!displaySize[0]||e.button!==0||pointers.size>=2)return;
 view.setPointerCapture(e.pointerId);
 pointers.set(e.pointerId,[e.clientX,e.clientY]);
 if(pointers.size===1)gesture={x:e.clientX,y:e.clientY,px:panX,py:panY,moved:false,pinch:false};
 else {
  const [x,y,d]=touchPair();gesture={x,y,d,px:panX,py:panY,start:scale,pinch:true};
 }
});
view.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return;
 pointers.set(e.pointerId,[e.clientX,e.clientY]);
 const g=gesture;
 if(pointers.size===2){
  const [x,y,d]=touchPair();
  scale=loadingDetail?1:cap(g.start*d/g.d);
  panX=x-(g.x-g.px)*scale/g.start;panY=y-(g.y-g.py)*scale/g.start;paintView();
 }else{
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(Math.abs(dx)+Math.abs(dy)>6)g.moved=true;
  if(scale>1&&g.moved){panX=g.px+dx;panY=g.py+dy;paintView()}
 }
});
function finishGesture(e){
 if(!pointers.delete(e.pointerId))return;
 if(pointers.size){
  const [x,y]=pointers.values().next().value;
  gesture={x,y,px:panX,py:panY,moved:true,pinch:true};return;
 }
 const g=gesture;gesture=null;
 if(e.type!=='pointerup'||g.pinch)return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(!g.moved&&Math.hypot(dx,dy)<7){
  const rect=shot.getBoundingClientRect();
  if(e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom)toggleZoom(...localPoint(e.clientX,e.clientY));
  else closeViewer();
 }else if(scale===1&&Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)lightbox(active-Math.sign(dx));
}
for(const name of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(name,finishGesture);
view.addEventListener('wheel',e=>{
 e.preventDefault();if(zoom.disabled)return;
 zoomAt(scale*Math.exp(-Math.min(160,Math.max(-160,e.deltaY*(e.deltaMode===1?15:1)))*.002),...localPoint(e.clientX,e.clientY))
},{passive:false});
window.addEventListener('resize',()=>{if(dialog.open)paintView()});
let closing=false;
function closeViewer(){
 if(!dialog.open||closing)return;
 if(reduced.matches||!dialog.animate){dialog.close();return}
 closing=true;const a=dialog.animate([{opacity:1},{opacity:0}],{duration:155,easing:'ease-in'});
 a.onfinish=()=>{if(closing)dialog.close();closing=false};
}
$('#close').onclick=closeViewer;
dialog.addEventListener('cancel',e=>{e.preventDefault();closeViewer()});
dialog.addEventListener('close',()=>{closing=false;if(!dialog.open){resetDetail();large.removeAttribute('src')}});

render(location.hash.slice(1));
