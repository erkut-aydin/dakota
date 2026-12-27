import{i as e,r as t}from"./index-B0_yGiz3.js";var n=e=>String(e??``).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),r=e=>String(e||``).replace(/\D/g,``),i=(e,t,r,i)=>t.map(t=>`<label class="${e}-sec"><input type="radio" name="${e}" value="${n(t.id)}"${t.id===r?` checked`:``}>${i(t)}</label>`).join(``);function a({studyo:a,metin:o,takilar:s,tenler:c,metaller:l,taslar:u,kunye:d,hat:f,olcu:p,sureler:m=[]}){let h=o.bolumler,g=Object.entries(h.menu),_=o.bakim.liste,v=o.sss,y=c.map(e=>`<label class="ten-sec" title="${n(e.ad)}"><input type="radio" name="ten" value="${n(e.id)}" aria-label="${n(e.ad)}"${e.id===`t3`?` checked`:``}><i style="--m:${n(e.ornek)}"></i></label>`).join(``),b=Math.ceil(Math.max(3,...m.map(e=>e.son))/3)*3,x=r(a.whatsapp),S=!x&&a.instagram?`https://ig.me/m/${a.instagram.replace(/^@/,``)}`:``,[,...C]=a.ad.split(` `),w=`${t()}<span class="marka-alt">${n(C.join(` `))}</span>`,T=s.filter(e=>e.aile===`halka`),E=s.filter(e=>e.aile!==`halka`),D=e=>`<li><button type="button" class="parca" data-taki="${n(e.id)}" data-tur="${n(e.tur)}">
<img src="./gorsel/taki/${n(e.id)}.webp" alt="" loading="lazy" decoding="async" width="${Math.round((p[e.id]?.[0]??10)*10)}" height="${Math.round((p[e.id]?.[1]??10)*10)}" style="--g:${p[e.id]?.[0]??10}"><span>${n(e.ad)}</span></button></li>`,O=[a.telefon&&[`Telefon`,`<a href="tel:+${r(a.telefon)}">${n(a.telefon)}</a>`],a.eposta&&[`E-posta`,`<a href="mailto:${n(a.eposta)}">${n(a.eposta)}</a>`],a.instagram&&[`Instagram`,`<a href="https://www.instagram.com/${n(a.instagram.replace(/^@/,``))}/" rel="noopener">@${n(a.instagram.replace(/^@/,``))}</a>`],a.adres&&[`Adres`,a.haritaLinki?`<a href="${n(a.haritaLinki)}" rel="noopener">${n(a.adres)}</a>`:n(a.adres)],...(a.saatler||[]).map(e=>[e.gun,n(e.saat)])].filter(Boolean),k=(e,t,r)=>{let i=(r||[]).filter(e=>e?.gorsel);return i.length?`<section id="${e}" class="koyu galeri-bolum${i.length<3?` tekli`:``}" aria-labelledby="b-${e}"><div class="galeri-bas"><h2 id="b-${e}">${t.galeri.map(e=>`<span>${e}</span>`).join(` `)}</h2><p>${t.galeriMetin}</p></div>
  <ul class="galeri">${i.map((e=>t=>`<li style="--o:${(t.en||3)/(t.boy||4)}"><figure><img src="${n(t.gorsel)}"${t.kucuk?` srcset="${n(t.kucuk)} 640w, ${n(t.gorsel)} ${t.en||1080}w" sizes="${e?`(max-width: 860px) 80vw, 44vw`:`(max-width: 860px) 58vw, 19vw`}"`:``}${t.en?` width="${t.en}" height="${t.boy}"`:``} alt="${n(t.aciklama||``)}" loading="lazy" decoding="async">${t.ad||t.sanatci?`<figcaption>${t.ad?`<b>/${n(t.ad)}/</b>`:``}${t.sanatci?`<span>@${n(t.sanatci.replace(/^@/,``))}</span>`:``}</figcaption>`:``}</figure></li>`)(i.length<3)).join(``)}</ul></section>`:``};return`
${e()}
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust">
  <a class="ad" href="#acilis" aria-label="${n(a.ad)}">${w}</a>
  <nav class="gezinme" id="gezinme" aria-label="Sayfa bölümleri">
    ${g.map(([e,t])=>`<a href="#${e}">${t}</a>`).join(``)}
  </nav>
  <a class="dugme ust-dugme" href="#tasarla">${h.acilis.dugme}</a>
  <button type="button" class="menu-ac" aria-expanded="false" aria-controls="gezinme">Menü</button>
</header>
<main id="icerik" tabindex="-1">

<section id="acilis" class="sahneli" data-durak="0" aria-labelledby="b-acilis">
  <div class="durus">
    <div class="yazi">
      <h1 class="okunur" id="b-acilis">${n(a.ad)}</h1>
      <p>${h.acilis.metin}</p>
      <a class="dugme" href="#tasarla">${h.acilis.dugme}</a>
    </div>
  </div>
  <div class="izler" id="izler" role="group" aria-label="Kulaktaki noktalar"></div>
</section>

<section id="metal" class="sahneli uzun perde" data-durak="0.25" aria-labelledby="b-metal">
  <div class="durus">
    <div class="yazi" role="group" aria-labelledby="b-metal">
      <h2 id="b-metal">${h.malzeme.baslik}</h2>
      <p>${h.malzeme.metin}</p>
      <div class="metaller" role="radiogroup" aria-labelledby="b-metal">${i(`metal`,l,`altin-sari`,e=>`<i style="--m:${n(e.renk)}"></i><span>${n(e.ad)}</span>`)}</div>
      <div class="tenler" role="radiogroup" aria-label="${o.arayuz.etiket.ten}">${y}</div>
    </div>
  </div>
</section>

<section id="tas" class="sahneli uzun perde" data-durak="0.5" aria-labelledby="b-tas">
  <div class="durus">
    <div class="yazi" role="group" aria-labelledby="b-tas">
      <h2 id="b-tas">${h.tas.baslik}</h2>
      <p>${h.tas.metin}</p>
      <div class="taslar" role="radiogroup" aria-labelledby="b-tas">${i(`tas`,u,`pirlanta-beyaz`,e=>`<img src="./gorsel/tas/${n(e.id)}.webp" alt="" loading="lazy" decoding="async" width="120" height="120"><span>${n(e.ad)}</span>`)}</div>
    </div>
  </div>
</section>

<section id="bolgeler" class="sahneli uzun" data-durak="0.75" aria-labelledby="b-bolge">
  <div class="durus">
    <div class="yazi">
      <h2 id="b-bolge">${h.bolgeler.baslik}</h2>
      <p class="bolge-giris">${h.bolgeler.metin}</p>
      <div class="bolge-kart" id="bolge-kart" aria-live="polite" hidden></div>
    </div>
  </div>
  <div class="etiketler" id="etiketler" role="group" aria-label="Kulak bölgeleri"></div>
</section>

<section id="koleksiyon" class="sahneli" data-durak="0.75" aria-labelledby="b-kol">
  <div class="tepsi">
    <div class="tepsi-bas">
      <h2 id="b-kol">${h.koleksiyon.baslik}</h2>
      <p>${h.koleksiyon.metin}</p>
    </div>
    <div class="tepsi-ray">
      <h3 id="b-halka">${h.koleksiyon.halkalar}</h3>
      <ul class="tepsi-sira" aria-labelledby="b-halka">${T.map(D).join(``)}</ul>
      <h3 id="b-cubuk">${h.koleksiyon.cubuklar}</h3>
      <ul class="tepsi-sira" aria-labelledby="b-cubuk">${E.map(D).join(``)}</ul>
    </div>
  </div>
  <div class="secilen" id="secilen" aria-live="polite" hidden></div>
</section>

<section id="nasil" class="duz" data-ust="kirmizi" aria-labelledby="b-nasil">
  <h2 id="b-nasil">${h.nasil.baslik}</h2>
  <div class="hat${f?``:` cizgisiz`}" id="hat">
    ${f?`<svg viewBox="${f.kutu.join(` `)}" aria-hidden="true">${f.yollar.map((e,t)=>`<path class="${t?`ince`:`ana`}" d="${e}" pathLength="1"/>`).join(``)}</svg>`:``}
    <ol>${h.nasil.adimlar.map((e,t)=>{let[r,i,a]=f?.adim[t]??[0,t,0],[o,s,c,l]=f?.kutu??[0,0,1,5];return`<li style="--x:${((r-o)/c*100).toFixed(1)}%;--y:${((i-s)/l*100).toFixed(1)}%" data-pay="${a}"><i aria-hidden="true">${t+1}</i><div><h3>${n(e.baslik)}</h3><p>${n(x?e.metin:e.metinNumarasiz??e.metin)}</p></div></li>`}).join(``)}</ol>
  </div>
</section>

<section id="dovme" class="sahneli uzun perde-dik" data-durak="1" aria-labelledby="b-dovme">
  <div class="durus">
    <div class="yazi" role="group" aria-labelledby="b-dovme">
      <h2 id="b-dovme">${h.dovme.baslik}</h2>
      <p>${h.dovme.metin}</p>
      <div class="desenler" id="desenler" role="radiogroup" aria-labelledby="b-dovme"></div>
      ${x?`<a class="dugme" id="wa-dovme" href="https://wa.me/${x}?text=${encodeURIComponent(o.whatsapp.dovme)}" rel="noopener">${h.dovme.dugme}</a>`:S?`<a class="dugme" id="wa-dovme" href="${S}" target="_blank" rel="noopener">${h.dovme.dugmeInstagram}</a>`:``}
    </div>
  </div>
</section>
${k(`galeri`,h.dovme,a.dovmeGalerisi)}
${k(`piercing-galeri`,h.bakim,a.piercingGalerisi)}

<section id="bakim" class="duz" aria-labelledby="b-sure">
  ${m.length?`<h2 id="b-sure">Yerine göre iyileşme</h2>
  <div class="sureler" style="--ay:${b}">
    <ul>${m.map(e=>`<li style="--b:${e.bas.toFixed(2)};--s:${e.son}"><h3>${n(e.adlar.join(`, `))}</h3><div><i aria-hidden="true"></i><p>${n(e.yazi)}</p></div></li>`).join(``)}</ul>
    <div class="aylar" aria-hidden="true">${Array.from({length:b/3+1},(e,t)=>`<span style="--a:${t*3}">${t?`${t*3} ay`:`Delindi`}</span>`).join(``)}</div>
  </div>`:``}
  <div class="iki" id="bakim-liste">
  <div class="bakim">
    <h2 id="b-bakim">${h.bakim.baslik}</h2>
    <ul>${_.map(e=>`<li>${e.baslik?`<h3>${n(e.baslik)}</h3>`:``}<p>${n(e.metin)}</p></li>`).join(``)}</ul>
  </div>
  <div class="sss">
    <h2>${h.bakim.sss}</h2>
    ${v.map(e=>`<details name="sss"><summary>${n(e.soru)}</summary><p>${n(e.cevap)}</p></details>`).join(``)}
  </div>
  </div>
</section>

<section id="randevu" class="sahneli perde-dik" data-durak="0" aria-labelledby="b-randevu">
  <div class="durus">
    <div class="yazi">
      <h2 id="b-randevu">${h.randevu.baslik}</h2>
      <div id="kombin" class="kombin" aria-live="polite"></div>
      <div class="dugmeler">
        ${x?`<a class="dugme" id="wa" href="https://wa.me/${x}" rel="noopener">${h.randevu.dugme}</a>`:S?`<a class="dugme" id="ig" href="${S}" target="_blank" rel="noopener" aria-describedby="ig-not">${h.randevu.dugmeInstagram}</a>`:``}
        <a class="dugme${x||S?` ikinci`:``}" href="#tasarla">${h.randevu.duzenle}</a>
      </div>
      ${S?`<p class="ig-not" id="ig-not" role="status">${h.randevu.notInstagram}</p>`:``}
      ${O.length?`<dl class="iletisim">${O.map(([e,t])=>`<div><dt>${n(e)}</dt><dd>${t}</dd></div>`).join(``)}</dl>`:``}
    </div>
  </div>
</section>
</main>
<footer class="alt">
  <p class="ad"><span class="okunur">${n(a.ad)}</span>${w}</p>
  <nav aria-label="Altbilgi">${g.map(([e,t])=>`<a href="#${e}">${t}</a>`).join(``)}</nav>
  ${d.length?`<details class="kunye"><summary>${h.altbilgi.kunye}</summary><ul>${d.map(e=>`<li>${e.adres?`<a href="${n(e.adres)}" rel="noopener">${n(e.ad)}</a>`:n(e.ad)}. ${n(e.kim||``)} ${e.lisansAdres?`<a href="${n(e.lisansAdres)}" rel="noopener license">${n(e.lisans)}</a>`:n(e.lisans||``)}</li>`).join(``)}</ul></details>`:``}
</footer>`}export{a as sayfaHtml};