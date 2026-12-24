(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const form=$("generatorForm"), name=$("name"), message=$("message"), base=$("baseUrl");
  const result=$("result"), feedback=$("feedback"), generated=$("generatedLink");
  const local=location.protocol==="file:" || ["localhost","127.0.0.1","[::1]"].includes(location.hostname);
  const invitationURL=new URL("index.html",location.href);
  invitationURL.search=""; invitationURL.hash="";
  if(!local)base.value=invitationURL.href;
  else $("advanced").open=true;
  const defaultMessage="Hay momentos que se vuelven inolvidables cuando los compartimos con las personas que más queremos.";
  function update(){
    $("previewGuest").textContent=name.value.trim()||"¡Estás invitado!";
    $("previewMessage").textContent=message.value.trim()||defaultMessage;
    $("charCount").textContent=message.value.length;
    result.hidden=true; feedback.textContent="";
  }
  name.addEventListener("input",update);message.addEventListener("input",update);base.addEventListener("input",update);
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const guest=name.value.trim(), note=message.value.trim();
    if(!guest){feedback.textContent="Escribe el nombre del invitado.";name.focus();return;}
    let url;
    try{
      if(base.value.trim()){
        url=new URL(base.value.trim());
        if(!["https:","http:"].includes(url.protocol))throw Error("URL inválida");
        if(url.pathname.endsWith("/generador.html"))url=new URL("index.html",url);
        if(url.pathname.endsWith("/"))url=new URL("index.html",url);
      }else url=new URL(invitationURL);
    }catch{
      feedback.textContent="Introduce una dirección pública válida (https://...).";base.focus();return;
    }
    url.search="";url.hash="";url.searchParams.set("invitado",guest);
    if(note)url.searchParams.set("dedicatoria",note);
    generated.value=url.href;
    $("resultName").textContent=guest;
    const publicURL=url.protocol==="https:" && !["localhost","127.0.0.1","[::1]"].includes(url.hostname);
    $("preview").href=url.href;
    $("whatsapp").href="https://wa.me/?text="+encodeURIComponent("¡Hola, "+guest+"! 💙\nTe invitamos a celebrar los 50 años de Miguel.\nAquí está tu invitación especial:\n"+url.href);
    $("whatsapp").hidden=!publicURL;
    result.hidden=false;
    feedback.textContent=publicURL?"":"Este enlace sirve como prueba local. Publica la página en GitHub Pages e introduce su URL para poder compartirlo por WhatsApp.";
  });
  $("copyLink").addEventListener("click",async()=>{
    try{
      if(navigator.clipboard && window.isSecureContext)await navigator.clipboard.writeText(generated.value);
      else{generated.select();generated.setSelectionRange(0,generated.value.length);if(!document.execCommand("copy"))throw Error();}
      feedback.textContent="Enlace copiado. Ya puedes pegarlo en WhatsApp.";
    }catch{generated.focus();generated.select();feedback.textContent="Selecciona y copia el enlace manualmente.";}
  });
  $("reset").addEventListener("click",()=>{name.value="";message.value="";update();name.focus();});
  update();
})();
