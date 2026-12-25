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

/* Falls der Kalender nach 15 Sekunden nicht geladen ist: Hinweis mit direktem Link anzeigen */
(function(){
  setTimeout(function(){
    document.querySelectorAll('.bp-cal-list').forEach(function(box){
      if(!box.querySelector('.r34ics-ajax-container.loading')) return;
      var p=document.createElement('p');
      p.className='bp-cal-fehler';
      p.innerHTML='Der Kalender konnte nicht geladen werden. Du kannst ihn <a href="https://calendar.google.com/calendar/u/0/embed?src=bg5scgv5cad81bntjfndli4f7g%40group.calendar.google.com" rel="noopener">direkt bei Google ansehen</a> oder uns schreiben.';
      box.appendChild(p);
    });
  },15000);
})();
