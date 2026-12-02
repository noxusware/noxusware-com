document.addEventListener('DOMContentLoaded',function(){
 var toggle=document.querySelector('.mobile-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav){toggle.addEventListener('click',function(){nav.style.display=nav.style.display==='flex'?'none':'flex';nav.style.position='absolute';nav.style.top='66px';nav.style.left='0';nav.style.right='0';nav.style.padding='20px';nav.style.background='#071126';nav.style.flexDirection='column';});}
 var year=document.getElementById('year');
 if(year){year.textContent=new Date().getFullYear();}
});
