/* DMA DRA — interacciones compartidas */
(function(){
  'use strict';

  /* ---- Header scroll state ---- */
  var header = document.querySelector('.site-header');
  function onScroll(){
    if(!header) return;
    if(window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---- Menú móvil ---- */
  var burger = document.querySelector('.burger');
  if(burger){
    burger.addEventListener('click', function(){
      document.body.classList.toggle('menu-open');
    });
    document.querySelectorAll('.mobile-menu a').forEach(function(a){
      a.addEventListener('click', function(){ document.body.classList.remove('menu-open'); });
    });
  }

  /* ---- Reveal al hacer scroll ---- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  },{threshold:0.12, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* ---- Contadores ---- */
  function animateCount(el){
    var target = parseFloat(el.getAttribute('data-count'));
    var dur = 1600, start = null;
    var decimals = (el.getAttribute('data-decimals')) ? parseInt(el.getAttribute('data-decimals')) : 0;
    function tick(ts){
      if(!start) start = ts;
      var p = Math.min((ts-start)/dur,1);
      var eased = 1-Math.pow(1-p,3);
      var val = target*eased;
      el.textContent = decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString('es-ES');
      if(p<1) requestAnimationFrame(tick);
      else el.textContent = decimals ? target.toFixed(decimals) : target.toLocaleString('es-ES');
    }
    requestAnimationFrame(tick);
  }
  var countIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ animateCount(e.target); countIO.unobserve(e.target); }
    });
  },{threshold:0.5});
  document.querySelectorAll('[data-count]').forEach(function(el){ countIO.observe(el); });

  /* ---- FAQ acordeón ---- */
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click', function(){
      var item = q.closest('.faq-item');
      var ans = item.querySelector('.faq-a');
      var isOpen = item.classList.contains('open');
      // cerrar otros del mismo contenedor
      var group = item.parentElement;
      group.querySelectorAll('.faq-item.open').forEach(function(o){
        if(o!==item){ o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; }
      });
      if(isOpen){ item.classList.remove('open'); ans.style.maxHeight = null; }
      else { item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
    });
  });

  /* ---- Lightbox ---- */
  var galItems = Array.prototype.slice.call(document.querySelectorAll('.gal-item'));
  if(galItems.length){
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML =
      '<button class="lb-close" aria-label="Cerrar">'+icoX()+'</button>'+
      '<button class="lb-nav prev" aria-label="Anterior">'+icoArrow('left')+'</button>'+
      '<button class="lb-nav next" aria-label="Siguiente">'+icoArrow('right')+'</button>'+
      '<img class="lb-img" alt="">'+
      '<div class="lb-caption"></div>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('.lb-img');
    var lbCap = lb.querySelector('.lb-caption');
    var current = 0;
    function srcOf(item){
      var img = item.querySelector('img');
      return img.getAttribute('data-full') || img.src;
    }
    function open(i){
      current = i;
      var item = galItems[current];
      lbImg.src = srcOf(item);
      lbCap.textContent = item.getAttribute('data-caption') || '';
      lb.classList.add('open');
      document.body.style.overflow='hidden';
    }
    function close(){ lb.classList.remove('open'); document.body.style.overflow=''; }
    function go(dir){
      current = (current + dir + galItems.length) % galItems.length;
      var item = galItems[current];
      lbImg.style.opacity=0;
      setTimeout(function(){ lbImg.src = srcOf(item); lbCap.textContent = item.getAttribute('data-caption')||''; lbImg.style.opacity=1; },150);
    }
    galItems.forEach(function(item,i){ item.addEventListener('click', function(){ open(i); }); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.prev').addEventListener('click', function(){ go(-1); });
    lb.querySelector('.next').addEventListener('click', function(){ go(1); });
    lb.addEventListener('click', function(e){ if(e.target===lb) close(); });
    document.addEventListener('keydown', function(e){
      if(!lb.classList.contains('open')) return;
      if(e.key==='Escape') close();
      if(e.key==='ArrowLeft') go(-1);
      if(e.key==='ArrowRight') go(1);
    });
  }

  /* ---- Formulario ---- */
  document.querySelectorAll('form[data-quote]').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var card = form.closest('.form-card') || form.parentElement;
      var success = card.querySelector('.form-success');
      form.style.display='none';
      if(success) success.classList.add('show');
    });
  });

  /* ---- Año footer ---- */
  document.querySelectorAll('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });

  /* ---- Iconos helper ---- */
  function icoX(){ return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg>'; }
  function icoArrow(d){
    if(d==='left') return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg>';
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg>';
  }
})();
