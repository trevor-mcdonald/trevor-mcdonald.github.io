(function(){
  var dlg=document.getElementById('lightbox'),img=document.getElementById('lb-img'),cap=document.getElementById('lb-cap');
  if(!dlg||typeof dlg.showModal!=='function')return;
  document.querySelectorAll('figure button[data-full]').forEach(function(b){
    b.addEventListener('click',function(){
      var fig=b.closest('figure'),fc=fig.querySelector('figcaption'),src=b.querySelector('img');
      img.src=b.getAttribute('data-full');img.alt=src?src.alt:'';
      cap.textContent=fc?fc.textContent:'';
      dlg.showModal();
    });
  });
  document.getElementById('lb-close').addEventListener('click',function(){dlg.close();});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
})();
