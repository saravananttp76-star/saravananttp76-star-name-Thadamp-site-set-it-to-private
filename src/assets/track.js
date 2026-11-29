(function(){var dl=window.dataLayer=window.dataLayer||[];
function ev(n,x){x=x||{};x.event=n;x.page_path=location.pathname;dl.push(x);}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a,button');if(!a)return;var h=a.getAttribute('href')||'';
 if(/wa\.me|whatsapp\.com/i.test(h))ev('thadamo_whatsapp',{link_id:a.id||a.className||''});
 else if(h.indexOf('tel:')===0)ev('thadamo_call');
 else if(h.indexOf('mailto:')===0)ev('thadamo_email');
 else if(/instagram\.com|facebook\.com/i.test(h))ev('thadamo_social',{network:/instagram/i.test(h)?'instagram':'facebook'});
 else if(/^\/check\/?$|thadamo\.com\/check/.test(h))ev('thadamo_check_cta');
 if(a.id==='start'&&location.pathname.indexOf('/check')===0)ev('thadamo_check_start');
},true);})();
