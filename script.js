(function(){
  "use strict";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var nav = document.getElementById("nav");
  var progress = document.getElementById("progress");
  function onScroll(){
    var y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle("scrolled", y > 20);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y/h)*100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  /* capability tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".cap-item"));
  var panes = Array.prototype.slice.call(document.querySelectorAll(".cap-pane"));
  function select(i){
    tabs.forEach(function(t,k){ t.setAttribute("aria-selected", k===i ? "true":"false"); });
    panes.forEach(function(p,k){ p.classList.toggle("active", k===i); });
  }
  tabs.forEach(function(t){
    t.addEventListener("click", function(){ select(parseInt(t.dataset.i,10)); });
    t.addEventListener("keydown", function(e){
      var i = parseInt(t.dataset.i,10);
      if(e.key==="ArrowDown"||e.key==="ArrowRight"){ e.preventDefault(); var n=(i+1)%tabs.length; tabs[n].focus(); select(n); }
      if(e.key==="ArrowUp"||e.key==="ArrowLeft"){ e.preventDefault(); var p=(i-1+tabs.length)%tabs.length; tabs[p].focus(); select(p); }
    });
  });

  /* ranked list reveal */
  var rows = Array.prototype.slice.call(document.querySelectorAll(".rank-row"));
  if(reduced){ rows.forEach(function(r){ r.classList.add("in"); }); }
  else if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var r = en.target, idx = rows.indexOf(r);
          setTimeout(function(){ r.classList.add("in"); }, (idx%5)*65);
          io.unobserve(r);
        }
      });
    }, {threshold:.15});
    rows.forEach(function(r){ io.observe(r); });
  } else { rows.forEach(function(r){ r.classList.add("in"); }); }
})();
