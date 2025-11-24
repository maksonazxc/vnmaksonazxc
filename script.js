(function(){
  function normalize(s){
    return s.toLowerCase().trim().replace(/\s+/g,' ');
  }
  var routes=[
    {keys:['про нас','about'], target:'#about'},
    {keys:['послуги','services'], target:'#services'},
    {keys:['галерея','gallery'], target:'#gallery'},
    {keys:['реєстрація','register'], target:'#register'},
    {keys:['контакти','contacts'], target:'#contacts'},
    {keys:['сайт','ціни','прайс','price','деталі','інфо'], target:'site.html'}
  ];
  function resolveTarget(q){
    var n=normalize(q);
    if(!n) return null;
    for(var i=0;i<routes.length;i++){
      for(var j=0;j<routes[i].keys.length;j++){
        if(n===routes[i].keys[j]) return routes[i].target;
      }
    }
    var ids=['about','services','gallery','register','contacts'];
    for(var k=0;k<ids.length;k++){
      if(ids[k].includes(n) || n.includes(ids[k])) return '#'+ids[k];
    }
    return null;
  }
  function onSubmit(e){
    e.preventDefault();
    var input=document.getElementById('site-search');
    if(!input) return;
    var q=input.value||'';
    var t=resolveTarget(q);
    if(t){
      if(t[0]==='#'){
        window.location.hash=t;
      }else{
        window.location.assign(t);
      }
    }
  }
  function init(){
    // init search
    var form=document.getElementById('search-form');
    if(form){
      form.addEventListener('submit',onSubmit);
    }
    // Background audio: play on 1st left-click, pause on every 3rd left-click (1 -> play, 2 -> none, 3 -> pause, 4 -> play ...)
    var audio=document.getElementById('bg-audio');
    if(audio){
      audio.volume=0.2;
      // Restore only play state; always start from the beginning on each page
      var wasPlaying = localStorage.getItem('bgAudioPlaying') === '1';
      var resetToStart = function(){
        try{ audio.currentTime = 0; }catch(_){}
      };
      if(audio.readyState>=1){ resetToStart(); }
      else { audio.addEventListener('loadedmetadata', resetToStart, {once:true}); }
      if(wasPlaying){ audio.play().catch(function(){}); }

      // Persist play/pause state only
      audio.addEventListener('play', function(){ try{ localStorage.setItem('bgAudioPlaying','1'); }catch(_){} });
      audio.addEventListener('pause', function(){ try{ localStorage.setItem('bgAudioPlaying','0'); }catch(_){} });

      var clickCount=0;
      var onClick=function(e){
        if(e && typeof e.button!== 'undefined' && e.button!==0) return; // only left click
        // ignore clicks on nav/links/buttons/inputs/forms
        var t = e && e.target ? e.target : null;
        if(t && typeof t.closest === 'function'){
          if(t.closest('nav, a, button, .btn, input, select, textarea, label, [role="button"], form, #search-form')){
            return;
          }
        }
        clickCount++;
        var mod = clickCount % 3;
        if(mod === 1){
          audio.play().catch(function(){});
        } else if(mod === 0){
          try{ audio.pause(); }catch(_){ }
        }
      };
      document.addEventListener('pointerdown', onClick);
    }
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',init);
  }else{ init(); }
})();
