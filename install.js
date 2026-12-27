const url=document.getElementById('url'),btn=document.getElementById('copy')
url.value=new URL('./manifest.json',location.href).href
btn.onclick=async()=>{url.select();try{await navigator.clipboard.writeText(url.value);btn.textContent='已复制'}catch{btn.textContent='请手动复制'}}
