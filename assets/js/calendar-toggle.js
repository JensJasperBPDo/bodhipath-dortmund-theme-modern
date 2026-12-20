(function(){
  document.querySelectorAll('.bp-cal').forEach(function(box){
    var btns=box.querySelectorAll('.bp-cal-tabs button');
    btns.forEach(function(b){
      b.addEventListener('click',function(){
        box.setAttribute('data-view',b.getAttribute('data-view'));
        btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
      });
    });
  });
})();
