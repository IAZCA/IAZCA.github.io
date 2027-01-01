/* Shared content + viewer. All text below is copied from the live site. */
(function(){
  var M='media/', yt=function(id){return 'https://img.youtube.com/vi/'+id+'/maxresdefault.jpg'};
  var videos=[
    {t:'Music Video: Car Vibin',d:'',yt:'-UgO388HKr0',clip:M+'car.mp4',poster:M+'car.jpg'},
    {t:'Documentary: Music Makes The Movie',d:'',yt:'Ru3RaZ0SZWo',poster:yt('Ru3RaZ0SZWo')},
    {t:'Edit: Malcolm Todd - Earrings',d:'',yt:'0Lm9VfqnqHA',poster:yt('0Lm9VfqnqHA')},
    {t:'Title Sequence: Quarantine Test Opening',d:'',src:'quarantine-test-opening.mp4',clip:M+'quarantine.mp4',poster:M+'quarantine.jpg'},
    {t:'City Symphony: Laurel',d:'',yt:'tgY2s6AMvYc',poster:yt('tgY2s6AMvYc')},
    {t:'Short: Homeward Bound',d:'',yt:'hc3AOWaUIW0',poster:yt('hc3AOWaUIW0')},
    {t:'Short: Workout With Isaac',d:'',yt:'fHrctBKT-jo',poster:yt('fHrctBKT-jo')}
  ];
  var sound=[
    {t:'Dinosaur Roar',d:'Layered, pitched, and textured foley built from scratch to give an extinct animal a believable voice.',src:'dinosaur-roar.mp4',clip:M+'dino.mp4',poster:M+'dino.jpg'},
    {t:'Robot Sound',d:'Mechanical clicks, servo whines, and synth layers stacked into one cohesive robotic voice.',src:'Robot-Sound.mp4',clip:M+'robot.mp4',poster:M+'robot.jpg'},
    {t:'Sputnik Sound Design',d:'A full soundscape built from scratch for an alien world — creature, environment, and machine.',src:'Sputnik_Sound%20Design%20Project%20-%20Trim.mp4',clip:M+'sputnik.mp4',poster:M+'sputnik.jpg'}
  ];
  var albums=[
    {t:'Moonlite',d:'Album 01',poster:M+'moon1.jpg',photos:[M+'moon1.jpg',M+'moon3.jpg',M+'moon2.jpg',M+'moon4.jpg',M+'moon5.jpg',M+'moon6.jpg']},
    {t:'Dante’s Retreat',d:'Album 02',poster:M+'dante2.jpg',photos:[M+'dante1.jpg',M+'dante2.jpg',M+'dante3.jpg']},
    {t:'Milk & Honey',d:'Album 03',poster:M+'honey1.jpg',photos:[M+'honey1.jpg',M+'honey2.jpg',M+'honey3.jpg']},
    {t:'Night Out',d:'Album 04',poster:M+'night1.jpg',photos:[M+'night1.jpg',M+'night2.jpg',M+'night3.jpg']},
    {t:'Mom',d:'Album 05',poster:M+'mom1.jpg',photos:[M+'mom1.jpg']}
  ];
  /* Marketing: one screen per client, showing its logo (logo:true = fit the picture, don't crop it).
     Pressing it opens that client's case study page: who they are, then each piece, newest first, with its views and likes. tall = a 9:16 phone video. */
  var marketing=[
    {t:'Virtual X Kitchen',d:'Social Media Marketing',poster:M+'vxk-logo.png',logo:true,since:'Nov 2026',
     about:'A halal virtual food hall in College Park, MD, next to the University of Maryland. I make their short-form videos, menu visuals and captions for TikTok and Instagram.',
     /* gain = everything since the start date, per platform: [posts, views, likes, followers then, followers now]. It also counts posts that aren't in works */
     gain:{from:'Nov 26, 2026',tiktok:[9,3820,142,523,528],instagram:[10,29127,444,2800,2800]},
     /* stats = [views, likes] per platform, read by hand from the account insights on asOf; null = not posted there yet; text = shown as it is */
     asOf:'Dec 30, 2026',works:[
      {t:'New Year’s Wrap Up 2026',d:'Virtual X Kitchen · Short-form video',when:'Dec 2026',src:'vxk-new-years-wrap-up.mp4',clip:M+'vxk-newyear.mp4',poster:M+'vxk-newyear.jpg',tall:true,
       blurb:'A 46-second thank-you to their customers, and the last video of 2026. It opens on a neon 2026 sign that flickers out, runs through the year’s events and food, and ends with a brick wall dropping in and a 2027 sign lighting up. Animated captions, sound matched to the lights and music.',
       where:'Posted on Instagram and TikTok'},
      {t:'Nihari Birria Tacos: The Taste Test',d:'Virtual X Kitchen · Short-form video',when:'Dec 2026',src:'vxk-nihari-taste-test.mp4',clip:M+'vxk-nihari.mp4',poster:M+'vxk-nihari.jpg',tall:true,
       blurb:'A 1:50 cooking reel with Chef Nomie: from cutting the beef and slow cooking it to crisping the tortillas, the first bites and a naan version. Voice-over, animated captions, sound effects and music.',
       stats:{tiktok:[662,32],instagram:[2100,60],youtube:null}},
      {t:'$5 Holiday Drinks Post',d:'Virtual X Kitchen · Graphic',when:'Dec 2026',kind:'Graphic',poster:M+'vxk-holiday5.jpg',act:'View',photos:[M+'vxk-holiday5.jpg'],
       blurb:'A holiday photo collage for Boba Chai’s new $5 drinks, framed with winter greenery. It is the cover of the holiday carousel on Instagram.',
       where:'Posted on Instagram'},
      {t:'Happy Holidays Carousel',d:'Virtual X Kitchen · Instagram carousel',when:'Dec 2026',kind:'Carousel',poster:M+'vxk-xmas3.jpg',act:'View',photos:[M+'vxk-xmas1.jpg',M+'vxk-xmas2.jpg',M+'vxk-xmas3.jpg'],
       blurb:'A three-slide holiday post: Boba Chai’s $5 drinks, a Krazi Chick slide that moves on Instagram, and a wreath greeting with every Virtual X Kitchen brand.',
       stats:{tiktok:null,instagram:[580,10],youtube:null}},
      {t:'Krazi Chick Holiday Animation',d:'Virtual X Kitchen · Motion graphic',when:'Dec 2026',kind:'Motion graphic',src:'vxk-krazi-chick.mp4',clip:M+'vxk-chick.mp4',poster:M+'vxk-chick.jpg',tall:true,
       blurb:'A furry green hand swings in, pulls a fry from the pile and slips away, with steam drifting over the plate. The second slide of the holiday carousel, shown here in its full-height version.',
       stats:{tiktok:[94,3],instagram:'Slide 2 of the holiday carousel',youtube:null}},
      {t:'Holiday Hours',d:'Virtual X Kitchen · Motion graphic',when:'Dec 2026',kind:'Motion graphic',src:'vxk-holiday-hours.mp4',clip:M+'vxk-hours.mp4',poster:M+'vxk-hours.jpg',tall:true,
       blurb:'A moving holiday hours notice: the food truck drives in under falling snow, brakes and honks, with Chef Nomie peeking out in a Santa hat.',
       stats:{tiktok:null,instagram:[473,6],youtube:null}},
      {t:'Nomie\'s POV: The Chaat Station',d:'Virtual X Kitchen · Short-form video',when:'Dec 2026',src:'vxk-chaat-station.mp4',clip:M+'vxk-chaat.mp4',poster:M+'vxk-chaat.jpg',tall:true,
       blurb:'A 35-second reel from behind the pani puri table, filmed in first person. Camera moves that follow each guest, a pop-in dish, comedy sound effects and an outro cut to a bhangra beat.',
       stats:{tiktok:[364,16],instagram:[2483,37],youtube:null}},
      {t:'Catering Vibes',d:'Virtual X Kitchen · Short-form video',when:'Dec 2026',src:'vxk-catering-vibes.mp4',clip:M+'vxk-catering.mp4',poster:M+'vxk-catering.jpg',tall:true,
       blurb:'A 20-second montage of real catered events, cut to the beat: the food, the buffet lines and the people enjoying it. Colour-matched clips, an opening title and an animated logo ending.',
       stats:{tiktok:[237,8],instagram:[659,23],youtube:null}},
      {t:'Chef Nomie in Cancun',d:'Virtual X Kitchen · Short-form video',when:'Dec 2026',src:'vxk-nomie-cancun.mp4',clip:M+'vxk-nomie.mp4',poster:M+'vxk-nomie.jpg',tall:true,
       blurb:'A 65-second travel story: Chef Nomie goes on vacation to Cancun and ends up cooking for the resort. Animated captions, pop-in dishes and a sound mix built around his voice-over.',
       stats:{tiktok:[271,9],instagram:[1258,62],youtube:null}},
      {t:'New $5 Drinks Poster',d:'Virtual X Kitchen · Poster',when:'Dec 2026',kind:'Poster',poster:M+'vxk-poster1.jpg',act:'View',photos:[M+'vxk-poster1.jpg'],
       blurb:'A poster for Boba Chai’s new $5 drinks: the Frozen Hot Chocolate standing on a snowy mountain peak under a pink and blue sky.',
       stats:{tiktok:[207,6],instagram:[760,7],youtube:null}},
      {t:'Holiday Hot Chocolate Poster',d:'Virtual X Kitchen · Poster',when:'Dec 2026',kind:'Poster',poster:M+'vxk-poster2.jpg',act:'View',photos:[M+'vxk-poster2.jpg'],
       blurb:'A cozy holiday poster: a Boba Chai hot chocolate in front of glowing holiday lights, with a hand reaching for a plate of cookies.',
       where:'Not posted yet'},
      {t:'Holiday Drinks Video',d:'Virtual X Kitchen · Short-form video',when:'Dec 2026',src:'vxk-holiday-drinks.mp4',clip:M+'vxk-drinks.mp4',poster:M+'vxk-drinks.jpg',tall:true,
       blurb:'A made-to-order montage launching Boba Chai’s five new $5 holiday drinks. Every clip is reframed and colour-matched, and the offer pops in at the end.',
       stats:{tiktok:[435,16],instagram:[16121,120],youtube:null}},
      {t:'$5 Holiday Drinks Menu',d:'Virtual X Kitchen · Menu photos',when:'Dec 2026',kind:'Menu photos',poster:M+'vxk-menu1.jpg',act:'View',photos:[M+'vxk-menu1.jpg',M+'vxk-menu2.jpg',M+'vxk-menu3.jpg',M+'vxk-menu4.jpg',M+'vxk-menu5.jpg'],
       blurb:'Five menu photos for the new holiday drinks: Winter Berry Refresher, Pistachio Milk Tea and three hot chocolates. They’re live on the Virtual X Kitchen online menu.'},
      {t:'Reintroduction Video',d:'Virtual X Kitchen · Short-form video',when:'Dec 2026',src:'vxk-reintro.mp4',clip:M+'vxk.mp4',poster:M+'vxk.jpg',tall:true,
       blurb:'A 44-second reintroduction to Virtual X Kitchen and its kitchens, with word-by-word captions timed to the voice.',
       stats:{tiktok:[1147,37],instagram:[2944,73],youtube:null}}
    ]}
  ];
  videos.forEach(function(x){x.kind='Video'});sound.forEach(function(x){x.kind='Sound'});albums.forEach(function(x){x.kind='Photos'});marketing.forEach(function(x){x.kind='Marketing'});
  var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Unbounded:wght@300;500;700;800&family=Sora:wght@200;300;400;600&family=Space+Mono:wght@400;700&display=swap';document.head.appendChild(fl);

  var IZ=window.IZ={videos:videos,sound:sound,albums:albums,marketing:marketing,all:videos.concat(albums,sound,marketing),
    name:'Ivan Alexander Zapata',role:'Creative Director · Video Editor · Storyteller',
    tagline:'Impressed yet? The show’s just starting.',
    about:'Audio Video Media Production graduate determined to create appealing projects that engage viewers. His short film placed top two at the Maryland Film Festival 2018, and he co-founded the photography business 3/5ths Production. His drive to create comes from his lifelong dream to entertain and bring joy to those who view his work.',
    email:'Ivanzapata712@gmail.com',bio:M+'bio.jpg'};

  /* Reduced-motion visitors and data savers get stills instead of clips */
  /* ?motion=on forces animation for design previews, because the owner's PC has Windows animation effects turned off */
  var force=/[?&]motion=on/.test(location.search),calm=!force&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(calm)document.documentElement.classList.add('calm');
  IZ.still=calm||(!force&&!!(navigator.connection&&navigator.connection.saveData));
  IZ.phone=matchMedia('(max-width:760px)').matches;

  /* media(item): a muted looping clip when one exists, otherwise the still.
     The poster stays visible if the phone refuses autoplay (iPhone Low Power Mode). */
  IZ.media=function(x,cls){
    if(x.clip&&!IZ.still) return '<video class="'+(cls||'cover')+'" src="'+x.clip+'" poster="'+x.poster+'" muted loop playsinline autoplay preload="none"></video>';
    return '<img class="'+(cls||'cover')+'" src="'+x.poster+'" alt="'+x.t.replace(/"/g,'')+'" loading="lazy">';
  };

  /* Autoplaying clips only run while they are on screen, which saves phone battery and data.
     Add data-manual to a video when the page controls it itself. */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      var v=e.target;if(v.dataset.manual!==undefined)return;
      if(e.isIntersecting&&!IZ.still){var q=v.play();if(q&&q.catch)q.catch(function(){})}else v.pause();
    })},{rootMargin:'80px'});
    var queued=false;
    var scan=function(){queued=false;[].forEach.call(document.querySelectorAll('video[autoplay]:not([data-iz])'),function(v){v.dataset.iz=1;io.observe(v)})};
    new MutationObserver(function(){if(!queued){queued=true;setTimeout(scan,60)}}).observe(document.documentElement,{childList:true,subtree:true});
  }

  /* open(item, element): the clicked element grows into the player.
     Phones: back button closes, swipe down closes, swipe sideways changes photo, rotation refits. */
  IZ.open=function(x,el){
    if(IZ.opened)return;IZ.opened=true;
    var r=el?el.getBoundingClientRect():{left:innerWidth/2-80,top:innerHeight/2-45,width:160,height:90};
    var scrim=document.createElement('div'),box=document.createElement('div'),cap=document.createElement('div'),close=document.createElement('button');
    var root=document.documentElement,oldOverflow=root.style.overflow,oldOver=root.style.overscrollBehaviorY,photo=null,idx=0,done=false,born=performance.now();
    scrim.className='iz-scrim';box.className='iz-box';cap.className='iz-cap';close.className='iz-close';
    close.textContent='×';close.setAttribute('aria-label','Close');
    cap.innerHTML='<b></b><span></span>';cap.firstChild.textContent=x.t;cap.lastChild.textContent=x.d;
    function place(a){box.style.left=a.left+'px';box.style.top=a.top+'px';box.style.width=a.width+'px';box.style.height=a.height+'px'}
    var works=x.works||null;
    function now(){return works?works[idx]:x}
    function fit(){
      var W=innerWidth,H=innerHeight,flat=H<500,narrow=W<700;
      if(now().tall){var th=H-(flat?16:narrow?190:150),tw=th*9/16,mw=W*(narrow?1:.9);if(tw>mw){tw=mw;th=tw*16/9}return{left:(W-tw)/2,top:flat?8:Math.max(64,(H-th)/2-30),width:tw,height:th}}
      if(x.photos){var pw=Math.min(W*(narrow?1:.92),1500),ph=H-(flat?16:narrow?190:150);return{left:(W-pw)/2,top:flat?8:Math.max(64,(H-ph)/2-30),width:pw,height:ph}}
      var w=Math.min(W*(narrow?1:.9),(H-(flat?16:170))*16/9),h=w*9/16;
      return{left:(W-w)/2,top:Math.max(8,(H-h)/2-(flat?0:24)),width:w,height:h};
    }
    place(r);
    var poster=new Image();poster.src=x.poster;poster.className='iz-poster';poster.alt='';box.appendChild(poster);
    [scrim,box,cap,close].forEach(function(n){document.body.appendChild(n)});
    root.style.overflow='hidden';root.style.overscrollBehaviorY='none';
    box.getBoundingClientRect();
    requestAnimationFrame(function(){scrim.classList.add('on');cap.classList.add('on');close.classList.add('on');place(fit())});
    function worksCap(){cap.lastChild.textContent=works[idx].t+(works.length>1?' · '+(idx+1)+' of '+works.length+' · swipe for more':'')}
    function play(m){if(m&&m.tagName==='VIDEO'){var pl=m.play();if(pl&&pl.catch)pl.catch(function(){})}}
    function media(w){var m=null;
      if(w.yt){m=document.createElement('iframe');m.src='https://www.youtube.com/embed/'+w.yt+'?autoplay=1&playsinline=1&rel=0';m.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';m.allowFullscreen=true;m.title=w.t;m.onload=isReady}
      else if(w.src){m=document.createElement('video');m.src=w.src;m.controls=true;m.playsInline=true;m.setAttribute('playsinline','');m.onloadeddata=isReady}
      return m}
    function step(d){
      if(works){if(works.length<2||done)return;idx=(idx+d+works.length)%works.length;var m=media(works[idx]);if(n)n.remove();n=m;poster.src=works[idx].poster||x.poster;if(n)box.insertBefore(n,poster);play(n);worksCap();place(fit());return}
      if(!photo)return;idx=(idx+d+x.photos.length)%x.photos.length;photo.src=x.photos[idx];cap.lastChild.textContent=(idx+1)+' of '+x.photos.length+' · swipe or tap for more'}
    var n=null,ready=false,grown=false;
    function reveal(){if(ready&&grown&&!done)poster.style.opacity=0}
    function isReady(){ready=true;reveal()}
    if(works){n=media(works[0]);worksCap()}
    else if(x.yt||x.src)n=media(x);
    else if(x.photos){n=photo=document.createElement('img');n.alt=x.t;n.onload=isReady;n.src=x.photos[0];n.style.cursor='pointer';n.onclick=function(e){var q=box.getBoundingClientRect();step(e.clientX<q.left+q.width*.3?-1:1)};cap.lastChild.textContent=x.photos.length>1?'1 of '+x.photos.length+' \u00b7 swipe or tap for more':''}
    if(n){box.insertBefore(n,poster);play(n)}
    /* A click anywhere outside the picture closes the player: the dark room, or the black bars around a video */
    box.addEventListener('click',function(e){
      if(performance.now()-born<450)return;
      var t=e.target;if(t===box){shut();return}
      if(t.tagName!=='VIDEO'||!t.videoWidth)return;
      var q=t.getBoundingClientRect(),s=Math.min(q.width/t.videoWidth,q.height/t.videoHeight),cw=t.videoWidth*s,ch=t.videoHeight*s,l=q.left+(q.width-cw)/2,tp=q.top+(q.height-ch)/2;
      if(e.clientX<l-2||e.clientX>l+cw+2||e.clientY<tp-2||e.clientY>tp+ch+2){e.preventDefault();shut()}
    });
    setTimeout(function(){grown=true;reveal()},620);
    setTimeout(isReady,3000);
    var sx=0,sy=0,st=false;
    function down(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;st=true}
    function up(e){if(!st)return;st=false;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
      if(Math.abs(dy)>70&&Math.abs(dy)>Math.abs(dx)*1.3)shut();else if((photo||works)&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){if(e.cancelable)e.preventDefault();step(dx<0?1:-1)}}
    [scrim,box].forEach(function(n){n.addEventListener('touchstart',down,{passive:true});n.addEventListener('touchend',up)});
    scrim.addEventListener('touchmove',function(e){e.preventDefault()},{passive:false});
    function refit(){place(fit())}
    function shut(viaBack){
      if(done)return;done=true;
      document.removeEventListener('keydown',key);removeEventListener('resize',refit);removeEventListener('popstate',pop);
      if(viaBack!==true)history.back();
      [].slice.call(box.children).forEach(function(c){if(c!==poster)c.remove()});
      poster.style.opacity=1;scrim.classList.remove('on');cap.classList.remove('on');close.classList.remove('on');
      root.style.overflow=oldOverflow;root.style.overscrollBehaviorY=oldOver;place(el?el.getBoundingClientRect():r);
      setTimeout(function(){IZ.opened=false},240);
      setTimeout(function(){[scrim,box,cap,close].forEach(function(n){n.remove()});if(el&&el.focus)el.focus({preventScroll:true})},640);
    }
    function pop(){shut(true)}
    function key(e){if(e.key==='Escape')shut();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
    history.pushState({iz:1},'');
    addEventListener('popstate',pop);addEventListener('resize',refit);
    document.addEventListener('keydown',key);scrim.onclick=function(){if(performance.now()-born>450)shut()};close.onclick=shut;close.focus({preventScroll:true});
  };

  /* wire every [data-open="group:index"] element to the viewer */
  document.addEventListener('click',function(e){
    var el=e.target.closest&&e.target.closest('[data-open]');if(!el)return;
    var p=el.dataset.open.split(':');IZ.open(IZ[p[0]][+p[1]],el);
  });
  IZ.tick=function(fn){var q=false;function run(){q=false;fn()}addEventListener('scroll',function(){if(!q){q=true;requestAnimationFrame(run)}},{passive:true});addEventListener('resize',fn);fn()};
  IZ.clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
})();
