(function(){
  var sidebar = document.getElementById('sidebar');
  var toggle = document.getElementById('sidebarToggle');
  var closeBtn = document.getElementById('sidebarClose');
  var cartSidebar = document.getElementById('cartSidebar');
  var cartToggle = document.getElementById('cartToggle');
  var cartClose = document.getElementById('cartClose');
  var backdrop = null;

  if(!sidebar || !toggle) return;

  function openSidebar(){
    sidebar.classList.add('open');
    document.body.classList.add('sidebar-open');
    sidebar.setAttribute('aria-hidden','false');
  }

  function closeSidebar(){
    sidebar.classList.remove('open');
    document.body.classList.remove('sidebar-open');
    sidebar.setAttribute('aria-hidden','true');
  }

  toggle.addEventListener('click', function(e){
    e.stopPropagation();
    if(sidebar.classList.contains('open')) closeSidebar(); else openSidebar();
  });

  if(closeBtn){
    closeBtn.addEventListener('click', function(e){ e.stopPropagation(); closeSidebar(); });
  }

  // Create backdrop element lazily
  function ensureBackdrop(){
    if(backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', function(){ closeCartSidebar(); closeSidebar(); });
    return backdrop;
  }

  function openCartSidebar(){
    if(!cartSidebar) return;
    cartSidebar.classList.add('open');
    cartSidebar.setAttribute('aria-hidden','false');
    // show backdrop on small screens
    var b = ensureBackdrop();
    requestAnimationFrame(function(){ b.classList.add('visible'); });
  }

  function closeCartSidebar(){
    if(!cartSidebar) return;
    cartSidebar.classList.remove('open');
    cartSidebar.setAttribute('aria-hidden','true');
    if(backdrop){ backdrop.classList.remove('visible'); }
  }

  if(cartToggle){
    cartToggle.addEventListener('click', function(e){ e.stopPropagation(); if(cartSidebar.classList.contains('open')) closeCartSidebar(); else openCartSidebar(); });
  }

  if(cartClose){ cartClose.addEventListener('click', function(e){ e.stopPropagation(); closeCartSidebar(); }); }

  // close on ESC
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeSidebar(); });

  // close when clicking outside sidebar on small screens
  document.addEventListener('click', function(e){
    // for left menu
    if(sidebar && sidebar.classList.contains('open')){
      if(!sidebar.contains(e.target) && e.target !== toggle) closeSidebar();
    }
    // for cart
    if(cartSidebar && cartSidebar.classList.contains('open')){
      if(!cartSidebar.contains(e.target) && e.target !== cartToggle) closeCartSidebar();
    }
  });

})();
