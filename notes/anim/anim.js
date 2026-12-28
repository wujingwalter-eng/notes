(function(){
var de=document.documentElement,pd=null;
try{pd=parent&&parent!==window?parent.document.documentElement:null}catch(e){}
function sync(){var t=pd&&pd.dataset.theme;if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';de.dataset.theme=t}
sync();
if(pd)new MutationObserver(sync).observe(pd,{attributes:true,attributeFilter:['data-theme']});
function fit(){var f=window.frameElement;if(f)f.style.height=Math.ceil(document.body.scrollHeight+2)+'px'}
addEventListener('load',function(){fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(document.body)});
})();
