(function(){"use strict";const r=t=>document.getElementById(t),b=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),C=()=>typeof D>"u"?null:D,j=t=>`<i class="sprite-image portrait-sprite" role="img" aria-label="${b(t.name)}" style="--sprite-image:url(&quot;${AressSpritePath("portraits/FACE_SPRITE.webp")}&quot;);--sprite-size:1600% 1300%;--sprite-position:${t.id%16/15*100}% ${Math.floor(t.id/16)/12*100}%"></i>`,i=window.AressSaveCore,P=t=>i.ITEM_RULES[t]?`<span class="item-icon item-sprite" aria-hidden="true" style="background-position:${t%16/15*100}% ${Math.floor(t/16)/23*100}%"></span>`:'<span class="save-item-empty" aria-hidden="true">—</span>';function k(t){const e=i.getItemPower(t);return i.getItemName(t)+[["atk",AressText.m108be1223b],["def",AressText.m9fe4d2ec5f],["mag",AressText.m4a28906b71],["amag",AressText.mfec3ae56cb]].map(([a,c])=>e[a]?` [${c}+${e[a]}]`:"").join("")}function y(t){t.stats.MOV=i.movement(t.classId,t.classLevels),t.stats.REN=i.weaponRange(t.equipIds[0]),t.calcStats=i.calculateDerivedStats(t.stats,t.equipIds,t.classId,t.classLevels)}function B(t){return'<dl class="battle-stats">'+[[AressText.m25d3b518a7,"HP","hp","txtHpTotal",65535,!0],[AressText.mcbd33bf106,"ATK","atk","txtAtkTotal",9999],[AressText.m0bdb68c0df,"MTK","mag","txtMagTotal",9999],[AressText.m30278366b4,"DEF","def","txtDefTotal",9999],[AressText.mef5c204d29,"MDF","ama","txtAmaTotal",9999],[AressText.mde2596ff85,"MOV","mov","txtMovTotal",5],[AressText.m5262a412ad,"REN","ren","txtRenTotal",5]].map(([a,c,v,s,n,l])=>{const u=v==="mov"||v==="ren"?`<span class="stat-pips ${v==="ren"?"stat-pips-range":""}" aria-hidden="true">${Array.from({length:5},(p,m)=>`<i class="${m<t[v]?"filled":""}"></i>`).join("")}</span>`:`<span class="stat-bar ${v==="hp"?"stat-bar-hp":""}" aria-hidden="true"><i style="width:${Math.min(100,t[v]/n*100)}%"></i></span>`;return`<div class="battle-stat ${l?"battle-stat-wide":""}"><dt>${a}<small class="stat-abbr">${c}</small></dt><dd id="${s}">${t[v].toLocaleString()}</dd>${u}</div>`}).join("")+"</dl>"}let J=null,g=null;const Q=AressSaveData.progressOptions;let d=null,R=null,U="",H="ARESS1.PRJ",x=1,I="party",E="",$=null,S="characters",M=!1,o={characters:{}};async function z(){const t=r("savePanel");t&&(t.dataset.rendered||(X(t),t.dataset.rendered="true"),J!==t&&(Z(),J=t),d||await(g||L("assets/ARESS1.PRJ","ARESS1.PRJ")),T())}function L(t,e){return _(fetch(t).then(a=>{if(!a.ok)throw new Error(AressText.mbb15f3c77c+t);return a.arrayBuffer()}),e)}function _(t,e){const a=t.then(c=>{g===a&&W(c,e)}).catch(c=>{g===a&&alert(AressText.m5a7c8e3793+c.message)}).finally(()=>{g===a&&(g=null)});return g=a,a}function W(t,e){try{const a=new Uint8Array(t),c=i.parseSave(a);R=a,H=e||"ARESS1.PRJ",x=Number(/^ARESS([1-5])\.PRJ$/i.exec(H)?.[1]||1),o={characters:{}},d=c,U=c.title,q(),V()}catch(a){alert(AressText.m5a22ffffc3+a.message)}}function X(t){t.innerHTML=`
      <div class="save-header-row section-heading">
          <div class="save-title-box">
            <h1>${AressText.m014a5e530d}</h1>
          </div>
          <div class="save-action-group">
            <input type="file" id="saveFileInput" accept=".PRJ,.prj" hidden>
            <button id="btnUploadSave" class="btn-subtle" title="${AressText.mf08d4d5f79}">${AressText.m6481e8fc08}</button>
            <button id="btnLoadSample1" class="btn-subtle" title="${AressText.m0f0fec36f5}">${AressText.mda35f748b0}</button>
            <button id="btnLoadSample0" class="btn-subtle" title="${AressText.m69eab8423b}">${AressText.mbdfd99c5af}</button>
            <button id="btnDownloadSave" class="btn-gold" title="${AressText.mf13ebadab7}">${AressText.m1fbad68516} (.PRJ)</button>
          </div>
        </div>

      <div class="save-top-card">
        <!-- ${AressText.m1bf04a3c90} -->
        <div class="save-meta-grid">
          <div class="meta-field">
            <label for="inputSaveSlot">${AressText.mc79b1a1a26}</label>
            <div class="meta-input-group"><select id="inputSaveSlot">${[1,2,3,4,5].map(e=>`<option value="${e}">${e} ${AressText.mf0202b2137}</option>`).join("")}</select></div>
          </div>
          <div class="meta-field">
            <label>${AressText.m82449db446}</label>
            <div class="meta-input-group">
              <input type="text" id="inputSaveTitle" maxlength="18" placeholder="${AressText.m6cc81f055f}">
            </div>
          </div>

          <div class="meta-field">
            <div class="save-money-heading"><label>${AressText.me17711366f}</label><button id="btnMaxMoney" class="btn-subtle" title="${AressText.m6d09cba8c3} 65535G">${AressText.m3836a4f218}</button></div>
            <div class="meta-input-group"><input type="number" id="inputSaveMoney" min="0" max="65535" placeholder="0"></div>
          </div>

          <div class="meta-field">
            <label>${AressText.mef3666faed}</label>
            <div class="meta-input-group">
              <input type="number" id="inputSaveDonation" min="0" max="99" placeholder="0">
            </div>
          </div>

          <div class="meta-field meta-progress">
            <label>${AressText.ma6c528500e}</label>
            <div class="meta-input-group">
              <select id="inputSaveProgress">${Q.map(e=>`<option value="${e.code}">${e.code} — ${b(e.label)}</option>`).join("")}</select>
            </div>

          </div>
        </div>


      </div>

      <div class="save-edit-toolbar">
      <nav class="save-edit-tabs btn-group" aria-label="${AressText.m8ca3d0c4ec}">
        <button data-save-edit="characters" class="selected" aria-pressed="true" aria-controls="saveCharactersPane">${AressText.mc47b54e84e}</button>
        <button data-save-edit="inventory" aria-pressed="false" aria-controls="saveInventoryPane">${AressText.m7c89d6ebe1}</button>
      </nav>
      <div id="saveCharacterFilters" class="save-character-toolbar">
        <div class="roster-tabs btn-group" role="group" aria-label="${AressText.me04289de2b}">
          <button class="roster-tab selected" data-tab="party" aria-pressed="true">${AressText.m4ac953404a} (<span id="tabPartyNum">0</span>)</button>
          <button class="roster-tab" data-tab="dead" aria-pressed="false">${AressText.m82d3130fa5} (<span id="tabDeadNum">0</span>)</button>
          <button class="roster-tab" data-tab="nonparty" aria-pressed="false">${AressText.m71a1f1c82c} (<span id="tabNonPartyNum">0</span>)</button>
          <button class="roster-tab" data-tab="all" aria-pressed="false">${AressText.m2878fe5864} (64)</button>
        </div>
        <input type="search" id="rosterSearch" class="roster-search" placeholder="${AressText.mb5ddf97c42} / ${AressText.m643ec7b83b}">
      </div>
      <div id="saveInventoryFilters" class="save-inventory-toolbar" hidden>
        <input id="inventorySearch" type="search" placeholder="${AressText.ma96c816caf}" aria-label="${AressText.m261d1c5e34}">
        <select id="inventoryCategory" aria-label="${AressText.m6f1249bcea}"><option value="">${AressText.m5de8adf783}</option>${[...new Set(Object.values(i.ITEM_RULES).filter(e=>!e[1]).map(e=>e[4]))].map(e=>`<option>${b(e)}</option>`).join("")}</select>
        <button id="btnResetInventoryFilters">${AressText.mb9465bfd2f}</button>
        <button id="btnClearInventory">${AressText.m063eb2b20e}</button>
      </div>
      </div>
      <section id="saveCharactersPane" aria-label="${AressText.m0589c51ba8}">
      <!-- ${AressText.mc88c58700f} -->
      <div class="save-roster-toolbar">
        <div class="roster-quick-tools">
          <button id="btnMaxPartyStats" class="btn-subtle" title="${AressText.m7c7d67a4bb}">${AressText.m61adbeddde}</button>
          <button id="btnMaxPartyClasses" class="btn-subtle" title="${AressText.m71de1a556f} 25 ${AressText.m16c7f3c903}">${AressText.m09663aa253}</button>
        </div>
      </div>

      <!-- ${AressText.m6bf30b545e} -->
      <div id="saveCharGrid" class="save-char-grid"></div>
      </section>

      <section id="saveInventoryPane" aria-label="${AressText.m8ff17a774d}" hidden>
        <div class="save-inventory-add">
          <select id="inventoryItem" aria-label="${AressText.mcb96782bbc}"></select>
          <input id="inventoryAddCount" type="number" min="1" max="720" value="1" aria-label="${AressText.me6cf04d549}">
          <button id="btnAddInventory">＋ ${AressText.m0006d696d8}</button>
        </div>
        <div id="saveInventoryList" class="save-inventory-list"></div>
      </section>

      <!-- ${AressText.m1c08aad5ff} -->
      <div id="saveDropzone" class="save-drop-overlay" hidden><div><strong>${AressText.m5786e4606e}</strong><p>${AressText.m4c411aaed6}</p></div></div>
      <div id="saveDrawer" class="save-drawer-scrim" hidden>
        <div id="saveDrawerPanel" class="save-drawer-panel" role="dialog" aria-modal="true" aria-label="${AressText.m5ee2cb7c1e}"></div>
      </div>
    `}function Z(){const t=r("saveFileInput");r("btnUploadSave").onclick=()=>t.click(),t.onchange=s=>{const n=s.target.files[0];n&&(_(n.arrayBuffer(),n.name),s.target.value="")},r("btnLoadSample1").onclick=()=>L("assets/ARESS1.PRJ","ARESS1.PRJ"),r("btnLoadSample0").onclick=()=>L("assets/ARESS0.PRJ","ARESS1.PRJ"),se(),r("savePanel").querySelectorAll("[data-save-edit]").forEach(s=>{s.onclick=()=>ae(s.dataset.saveEdit)});const e=r("saveDropzone");let a=0;const c=()=>{a=0,e.hidden=!0},v=s=>!r("savePanel").hidden&&[...s.dataTransfer?.types||[]].includes("Files");document.addEventListener("dragenter",s=>{v(s)&&(s.preventDefault(),a++,e.hidden=!1)}),document.addEventListener("dragover",s=>{v(s)&&(s.preventDefault(),s.dataTransfer.dropEffect="copy",e.hidden=!1)}),document.addEventListener("dragleave",s=>{v(s)&&(--a<=0||!s.relatedTarget)&&c()}),document.addEventListener("drop",s=>{if(!v(s))return;s.preventDefault(),c();const n=s.dataTransfer.files[0];n&&_(n.arrayBuffer(),n.name)}),document.addEventListener("dragend",c),document.addEventListener("keydown",s=>{s.key==="Escape"&&(c(),q())}),r("inputSaveSlot").onchange=s=>{x=[1,2,3,4,5].includes(Number(s.target.value))?Number(s.target.value):1},r("inputSaveTitle").oninput=r("inputSaveTitle").onchange=s=>{s.isComposing||(s.target.value=i.limitTitle(s.target.value),d&&s.target.value!==U?o.title=s.target.value:delete o.title,d&&(d.title=s.target.value))},r("inputSaveTitle").oncompositionend=()=>r("inputSaveTitle").dispatchEvent(new Event("input")),r("inputSaveMoney").oninput=r("inputSaveMoney").onchange=s=>{const n=s.target.valueAsNumber;!Number.isFinite(n)&&s.type==="input"||(o.money=Number.isFinite(n)?Math.max(0,Math.min(65535,Math.trunc(n))):0,s.target.value=o.money,d&&(d.money=o.money))},r("btnMaxMoney").onclick=()=>{r("inputSaveMoney").value=65535,r("inputSaveMoney").dispatchEvent(new Event("change"))},r("inputSaveDonation").oninput=r("inputSaveDonation").onchange=s=>{const n=s.target.valueAsNumber;!Number.isFinite(n)&&s.type==="input"||(o.donationCount=Number.isFinite(n)?Math.max(0,Math.min(99,Math.trunc(n))):0,s.target.value=o.donationCount,d&&(d.donationCount=o.donationCount))},r("inputSaveProgress").onchange=s=>{const n=parseInt(s.target.value,10);o.mainProgress=Math.max(0,Math.min(65535,isNaN(n)?0:n)),d&&(d.mainProgress=o.mainProgress)},r("btnDownloadSave").onclick=()=>{if(!d||!R){alert(AressText.mf627d15f7b);return}try{ee();const s=i.patchSave(R,o);i.downloadSave(s,`ARESS${[1,2,3,4,5].includes(x)?x:1}.PRJ`)}catch(s){alert(AressText.maf7aae76b5+s.message)}},document.querySelectorAll(".roster-tab").forEach(s=>{s.onclick=()=>{document.querySelectorAll(".roster-tab").forEach(n=>{n.classList.toggle("selected",n===s),n.setAttribute("aria-pressed",String(n===s))}),I=s.dataset.tab,h()}}),r("rosterSearch").oninput=s=>{E=s.target.value.trim().toLowerCase(),h()},r("btnMaxPartyStats").onclick=()=>{d&&confirm(AressText.m84e8afc41b)&&(d.characters.forEach(s=>{if(s.inParty){o.characters[s.id]||(o.characters[s.id]={}),o.characters[s.id].stats||(o.characters[s.id].stats={});const n=i.baseStats(s.stats,s.equipIds);i.STAT_KEYS.forEach(l=>{l!=="MOV"&&l!=="REN"&&(n[l]=i.STAT_LIMITS[l])}),s.stats=i.equippedStats(n,s.equipIds),o.characters[s.id].stats={...s.stats},y(s)}}),h(),$!=null&&A($))},r("btnMaxPartyClasses").onclick=()=>{d&&confirm(AressText.md5e168bba2)&&(d.characters.forEach(s=>{s.inParty&&(o.characters[s.id]||(o.characters[s.id]={}),s.classLevels=new Array(15).fill(25),s.currentLevel=25,o.characters[s.id].classLevels=s.classLevels.slice(),y(s))}),h(),$!=null&&A($))},r("saveDrawer").onclick=s=>{s.target===r("saveDrawer")&&q()}}function ee(){if(r("inputSaveTitle")&&r("inputSaveTitle").dispatchEvent(new Event("change")),r("inputSaveMoney")&&r("inputSaveMoney").dispatchEvent(new Event("change")),r("inputSaveDonation")&&r("inputSaveDonation").dispatchEvent(new Event("change")),r("inputSaveProgress")){const t=parseInt(r("inputSaveProgress").value,10),e=Math.max(0,Math.min(65535,isNaN(t)?0:t)),a=d.raw[23]|d.raw[24]<<8,c=d.raw[20]|d.raw[21]<<8;(e!==a||o.mainProgress!==void 0||e<=71&&c!==i.unlockedLocations(e))&&(o.mainProgress=e)}if(d){const t=te().map(a=>a.id),e=d.partyIds.slice(0,d.partySize);JSON.stringify(t)!==JSON.stringify(e)?o.partyIds=t:delete o.partyIds}}function V(){if(d){if(r("inputSaveSlot").value=x,r("inputSaveTitle").value=i.limitTitle(d.title||""),r("inputSaveMoney").value=d.money!=null?d.money:0,r("inputSaveDonation").value=Math.min(99,d.donationCount||0),r("inputSaveProgress")){const t=d.mainProgress??0;r("inputSaveProgress").querySelector(`option[value="${t}"]`)||r("inputSaveProgress").add(new Option(`${t} — ${AressText.m8f5abed680}`,t)),r("inputSaveProgress").value=t}G(),h()}}function G(){if(!d)return;const t=d.characters.filter(e=>e.inParty);r("tabPartyNum").textContent=t.length,r("tabNonPartyNum").textContent=d.characters.filter(e=>i.characterState(e)==="nonparty").length,r("tabDeadNum").textContent=d.characters.filter(e=>i.characterState(e)==="dead").length,T()}function te(){return d?[...new Set([...d.partyIds.slice(0,d.partySize),...d.characters.map(e=>e.id)])].map(e=>d.characters[e]).filter(e=>e?.inParty):[]}function ae(t){S=t==="inventory"?"inventory":"characters",q(),r("saveCharactersPane").hidden=S!=="characters",r("saveInventoryPane").hidden=S!=="inventory",r("saveCharacterFilters").hidden=S!=="characters",r("saveInventoryFilters").hidden=S!=="inventory",r("savePanel").querySelectorAll("[data-save-edit]").forEach(e=>{const a=e.dataset.saveEdit===S;e.classList.toggle("selected",a),e.setAttribute("aria-pressed",String(a))}),S==="inventory"&&T()}function Y(){return{query:r("inventorySearch").value.trim().toLowerCase(),category:r("inventoryCategory").value}}function F(t,{query:e,category:a}){const c=i.ITEM_RULES[t];return(!e||(i.getItemName(t)+" "+(c?.[3]||"")).toLowerCase().includes(e))&&(!a||c?.[4]===a)}function w(){const t=new Map;for(const e of d.inventory)t.set(e.itemId,(t.get(e.itemId)||0)+1);return t}function T(t=!1){if(!(!d||S!=="inventory"||!r("saveInventoryList")||M)){M=!0;try{const e=w(),a=Y(),c=[...e].filter(([n])=>F(n,a)).sort((n,l)=>n[0]-l[0]),v=i.INVENTORY_LIMIT-d.inventory.length,s=r("inventoryItem");if(s.dataset.query!==a.query||s.dataset.category!==a.category){const n=s.value,l=Object.keys(i.ITEM_RULES).map(Number).filter(u=>!i.ITEM_RULES[u][1]&&F(u,a));s.innerHTML=l.map(u=>`<option value="${u}">${b(k(u))}</option>`).join(""),n!==""&&l.includes(Number(n))&&(s.value=n),s.disabled=!l.length,s.dataset.query=a.query,s.dataset.category=a.category}if(r("inventoryAddCount").max=Math.max(1,v),r("inventoryAddCount").value=Math.max(1,Math.min(Math.max(1,v),Number(r("inventoryAddCount").value)||1)),r("btnAddInventory").disabled=!v||s.disabled,r("btnClearInventory").disabled=!c.some(([n])=>i.canRemoveInventoryItem(n)),t===!0){r("saveInventoryList").querySelectorAll("[data-inventory-quantity]").forEach(n=>{const l=Number(n.dataset.inventoryQuantity),u=e.get(l);n.value=u,n.min=n.readOnly?u:0,n.max=n.readOnly?u:u+v});return}r("saveInventoryList").innerHTML=c.length?c.map(([n,l])=>{const u=i.ITEM_RULES[n],p=i.canRemoveInventoryItem(n),m=u?.[4]||AressText.mb22a663aee,f=u?u[2]?`${u[2].toLocaleString()} G`:AressText.m456448b50c:AressText.m7d75a463ec;return`<article class="save-inventory-card" data-inventory-id="${n}">
        <button class="save-inventory-remove" data-inventory-clear="${n}" aria-label="${AressText.m6135d4159e}${b(i.getItemName(n))}" title="${AressText.m6135d4159e}${b(i.getItemName(n))}" ${p?"":"disabled"}>×</button>
        <div class="save-inventory-card-heading">${u?P(n):'<span class="save-item-empty">—</span>'}<h3>${u&&!u[1]?`<button class="save-inventory-name" data-jump-item="${n}">${b(i.getItemName(n))}</button>`:b(i.getItemName(n))}</h3></div>
        <div class="save-inventory-card-meta"><div class="save-inventory-labels"><span>${b(m)}</span><span>${f}</span></div>
          <input type="number" data-inventory-quantity="${n}" aria-label="${b(i.getItemName(n))}${AressText.mbe547beabf}" min="${p?0:l}" max="${p?l+v:l}" value="${l}" ${p?"":"readonly"}></div>
      </article>`}).join(""):AressText.m6b4c186b5e}finally{M=!1}}}function K(t,e){o.inventory||(o.inventory=[]);const a=o.inventory.find(c=>c.slot===t);a?a.itemId=e:o.inventory.push({slot:t,itemId:e})}function N(t,e,a=!0){if(!d)return;const c=d.inventory,v=c.filter(p=>p.itemId===t).length,s=!!i.ITEM_RULES[t]&&!i.ITEM_RULES[t][1],n=i.canRemoveInventoryItem(t)?0:v,l=s?v+i.INVENTORY_LIMIT-c.length:v,u=Math.max(n,Math.min(l,Math.trunc(Number(e)||0)));if(u>v){const p=new Set(c.map(f=>f.slot));let m=u-v;for(let f=0;m&&f<i.INVENTORY_LIMIT;f++)p.has(f)||(c.push({slot:f,itemId:t,name:i.getItemName(t)}),K(f,t),m--)}else if(u<v){let p=v-u;for(let m=c.length-1;p&&m>=0;m--)c[m].itemId===t&&(K(c[m].slot,65535),c.splice(m,1),p--)}a&&T()}function se(){for(const t of["inventorySearch","inventoryCategory"])r(t).addEventListener(t==="inventorySearch"?"input":"change",T);r("btnResetInventoryFilters").onclick=()=>{r("inventorySearch").value="",r("inventoryCategory").value="",T()},r("btnAddInventory").onclick=()=>{const t=Number(r("inventoryItem").value);if(r("btnAddInventory").disabled||!d)return;const e=w().get(t)||0,a=Math.max(1,Math.trunc(Number(r("inventoryAddCount").value)||1));N(t,e+a)},r("saveInventoryList").onclick=t=>{const e=t.target.closest("button");if(!e||e.disabled)return;const a=e.closest("[data-inventory-id]"),c=Number(a.dataset.inventoryId);e.hasAttribute("data-inventory-clear")&&N(c,0)},r("saveInventoryList").onchange=t=>{if(M)return;const e=t.target.closest("[data-inventory-quantity]");if(!e)return;const a=Number(e.dataset.inventoryQuantity);N(a,e.value,!1),T((w().get(a)||0)>0)},r("btnClearInventory").onclick=()=>{if(!d)return;const t=Y(),e=[...w()].filter(([c])=>F(c,t)&&i.canRemoveInventoryItem(c)),a=e.reduce((c,[,v])=>c+v,0);if(!(!a||!confirm(`${AressText.m2647910f6f} ${a} ${AressText.m902a447ac9}？`))){for(const[c]of e)N(c,0,!1);T()}}}function ne(t,e){const a=d.characters[t];t===0||!a||(a.statusByte=e==="dead"?a.statusByte|128:a.statusByte&127,o.characters[t]||(o.characters[t]={}),o.characters[t].statusByte=a.statusByte,re(t,e==="party"))}function re(t,e){const a=d?.characters[t];!a||t===0&&!e||(a.inParty=e,G(),h(),$!=null&&A($))}function h(){const t=r("saveCharGrid");if(!t||!d)return;let e=d.characters.slice();if(I==="party"?e=e.filter(a=>a.inParty):I==="nonparty"?e=e.filter(a=>i.characterState(a)==="nonparty"):I==="dead"&&(e=e.filter(a=>i.characterState(a)==="dead")),E&&(e=e.filter(a=>a.name.toLowerCase().includes(E)||a.shortName.toLowerCase().includes(E)||a.className.toLowerCase().includes(E))),!e.length){t.innerHTML=AressText.ma48de35861;return}t.innerHTML=e.map(a=>{const c=a.calcStats;return`
        <article class="save-char-card ${a.inParty?"in-party":""}" data-char-id="${a.id}" tabindex="0" role="button" aria-label="${AressText.me0d4485966}${b(a.name)}">
          <div class="card-top">
            <div class="card-portrait-wrap">
              ${j(a)}
            </div>
            <div class="card-title-wrap">
              <h3 class="card-char-name">${b(a.name)}${i.characterState(a)==="dead"?AressText.md210cd6a32:""}</h3>
              <div class="card-char-meta">
                <span>Lv.${a.currentLevel}</span>
                <span>${b(a.className)}</span>

              </div>
            </div>
          </div>

          <div class="card-stat-bars">
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m25d3b518a7}</span>
              <span class="card-stat-val">${c.hp.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.mcbd33bf106}</span>
              <span class="card-stat-val">${c.atk.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m30278366b4}</span>
              <span class="card-stat-val">${c.def.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m0bdb68c0df}</span>
              <span class="card-stat-val">${c.mag.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.mef5c204d29}</span>
              <span class="card-stat-val">${c.ama.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m769647fa36}</span>
              <span class="card-stat-val">${c.mov}</span>
            </div>
          </div>
        </article>
      `}).join(""),t.querySelectorAll(".save-char-card").forEach(a=>{a.onkeydown=c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),a.click())},a.onclick=()=>{const c=Number(a.dataset.charId);ie(c)}})}function ie(t){$=t,A(t),r("saveDrawer").hidden=!1,r("btnCloseDrawer").focus()}function q(){$=null,r("saveDrawer")&&(r("saveDrawer").hidden=!0),h()}function le(t){const e=i.baseStats(t.stats,t.equipIds),a=t.equipIds.map((c,v)=>i.canEquip(c,t.classId,v)?c:65535);a.every((c,v)=>c===t.equipIds[v])||(t.equipIds=a,t.equipNames=a.map(i.getItemName),t.stats=i.equippedStats(e,a),o.characters[t.id]||(o.characters[t.id]={}),Object.assign(o.characters[t.id],{equipIds:a.slice(),stats:{...t.stats}}),y(t))}function A(t){const e=d.characters[t];if(!e)return;const a=r("saveDrawerPanel"),c=e.calcStats,v=i.CLASS_NAMES.map((n,l)=>`<option value="${l}" ${e.classId===l?"selected":""}>${n}</option>`).join("");function s(n,l){let u=l===65535,p=`<option value="65535" ${l===65535?"selected":""}>（${AressText.m527c6244d3}）</option>`;return C()&&C().item_names&&C().item_names.forEach((m,f)=>{i.canEquip(f,e.classId,n)&&!i.ITEM_RULES[f]?.[1]&&(l===f&&(u=!0),p+=`<option value="${f}" ${l===f?"selected":""}>${b(k(f))}</option>`)}),u||(p+=`<option value="${l}" selected disabled>${AressText.m94eeb315e0} · ${b(i.getItemName(l))}</option>`),`<div class="save-equip-control"><span data-equip-icon="${n}">${P(l)}</span><select class="equip-select" data-slot="${n}" aria-label="${AressText.mf156ccd78f}">${p}</select></div>`}a.innerHTML=`
      <div class="drawer-header profile-heading character-profile-heading">
        <div class="drawer-char-header">
          <div class="drawer-portrait">${j(e)}</div>
          <div class="drawer-char-info">
            <div class="save-name-row"><h2>${b(e.name)}</h2><select id="selCharacterState" aria-label="${AressText.m3be4a077e9}" ${e.id===0?"disabled":""}>${[["party",AressText.m4ac953404a],["dead",AressText.m82d3130fa5],["nonparty",AressText.m71a1f1c82c]].map(([n,l])=>`<option value="${n}" ${i.characterState(e)===n?"selected":""}>${l}</option>`).join("")}</select></div>
            ${e.shiftedOriginal?`<p>${AressText.mf52c68fbb4}</p>`:""}
            <dl class="character-identity">
              <div><dt>${AressText.m50b5b1d2ab}</dt><dd>${b(e.fullName||e.name)}</dd></div>
              <div><dt>${AressText.m5f276e7a9b}</dt><dd>${e.sex}</dd></div>
              <div><dt>${AressText.mb13977d1ca}</dt><dd>${e.age}</dd></div>

              <div><dt>${AressText.m20136656da}</dt><dd data-save-race>${b(e.raceName)}</dd></div>
              <div><dt>${AressText.m643ec7b83b}</dt><dd><select id="selDrawerClass">${v}</select></dd></div>
            </dl>
          </div>
        </div>
        <button id="btnCloseDrawer" class="drawer-close" aria-label="${AressText.mc7fdddf79e}">×</button>
      </div>
      <div id="saveBattleStats">${B(c)}</div>
      <section class="formula-section-card character-attributes">
        <h3><span>${AressText.me88a4ac951}</span><button id="btnMaxCharStats" class="btn-subtle">${AressText.m8e71901ec7}</button></h3>
        <div class="stats-edit-grid">
          ${i.STAT_KEYS.filter(n=>!["MOV","REN"].includes(n)).map(n=>{const l=i.baseStats(e.stats,e.equipIds)[n];return`<div class="stat-edit-box"><label for="saveStat-${n}">${i.STAT_NAMES[n]}</label><div class="stat-edit-value"><span data-stat-display="${n}">${l}</span><input id="saveStat-${n}" type="number" class="input-stat" data-stat="${n}" aria-label="${i.STAT_NAMES[n]}" min="0" max="${i.STAT_LIMITS[n]}" value="${l}"></div></div>`}).join("")}
        </div>
      </section>

      <!-- ${AressText.mccf5e16819} -->
      <section class="formula-section-card">
        <h3><span>${AressText.mccf5e16819}</span><button id="btnStrongestEquipment" class="btn-subtle">${AressText.mc65faec9aa}</button></h3>
        <div class="equip-slots-grid">
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m4fe131173e}</span>
            ${s(0,e.equipIds[0])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.mf511deb5e0}</span>
            ${s(1,e.equipIds[1])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m9bafd4cff5}</span>
            ${s(2,e.equipIds[2])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m7c89d6ebe1} 1</span>
            ${s(3,e.equipIds[3])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m7c89d6ebe1} 2</span>
            ${s(4,e.equipIds[4])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m7c89d6ebe1} 3</span>
            ${s(5,e.equipIds[5])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m7c89d6ebe1} 4</span>
            ${s(6,e.equipIds[6])}
          </div>
        </div>
      </section>

      <!-- 15 ${AressText.mc31fc36c9e} -->
      <section class="formula-section-card">
        <h3>
          <span>${AressText.m6777bd0265}</span>
          <button id="btnMaxCharClasses" class="btn-subtle" style="font-size:16px;padding:3px 8px;">${AressText.m2e080bb5fb} 25 ${AressText.m16c7f3c903}</button>
        </h3>
        <div class="class-levels-grid">
          ${i.CLASS_NAMES.map((n,l)=>{const u=e.classLevels[l],p=u!==255;return`
              <div class="class-level-item ${p?"unlocked":""}">
                <span>${n}</span>
                <div class="class-level-inputs">
                  <label style="font-size:16px;color:var(--muted);">Lv</label>
                  <input type="number" class="input-class-lv" data-class-idx="${l}" min="0" max="25" value="${p?u:""}" placeholder="${AressText.m5a85554cd7}">
                </div>
              </div>
            `}).join("")}
        </div>
      </section>
    `,r("btnCloseDrawer").onclick=q,r("btnStrongestEquipment").onclick=()=>{var l;const n=i.baseStats(e.stats,e.equipIds);for(let u=0;u<3;u++){const m=[...a.querySelector(`.equip-select[data-slot="${u}"]`).options].find(f=>!f.disabled&&f.value!=="65535");e.equipIds[u]=m?Number(m.value):65535}e.equipNames=e.equipIds.map(i.getItemName),e.stats=i.equippedStats(n,e.equipIds),(l=o.characters)[t]||(l[t]={}),Object.assign(o.characters[t],{equipIds:e.equipIds.slice(),stats:{...e.stats}}),y(e),h(),A(t)},r("selCharacterState").onchange=n=>ne(t,n.target.value),r("selDrawerClass").onchange=n=>{const l=parseInt(n.target.value,10);e.classId=l,e.className=i.CLASS_NAMES[l]||`${AressText.m643ec7b83b} #${l}`,e.classLevels[l]===255&&(e.classLevels[l]=0),e.currentLevel=e.classLevels[l],le(e),o.characters[t]||(o.characters[t]={}),o.characters[t].classId=l,o.characters[t].classLevels=e.classLevels.slice(),y(e),A(t),h()},a.querySelectorAll(".input-stat").forEach(n=>{n.oninput=l=>{const u=l.target.dataset.stat,p=Math.max(0,Math.min(i.STAT_LIMITS[u],parseInt(l.target.value,10)||0)),m=i.baseStats(e.stats,e.equipIds);m[u]=p,e.stats=i.equippedStats(m,e.equipIds),l.target.value=p,a.querySelector(`[data-stat-display="${u}"]`).textContent=p,o.characters[t]||(o.characters[t]={}),o.characters[t].stats||(o.characters[t].stats={}),o.characters[t].stats={...e.stats},y(e),O(e.calcStats),h()}}),r("btnMaxCharStats").onclick=()=>{const n=i.baseStats(e.stats,e.equipIds);i.STAT_KEYS.forEach(l=>{l!=="MOV"&&l!=="REN"&&(n[l]=i.STAT_LIMITS[l])}),e.stats=i.equippedStats(n,e.equipIds),o.characters[t]||(o.characters[t]={}),o.characters[t].stats=Object.assign({},e.stats),y(e),A(t)},a.querySelectorAll(".equip-select").forEach(n=>{n.onchange=l=>{const u=parseInt(l.target.dataset.slot,10),p=parseInt(l.target.value,10);if(!i.canEquip(p,e.classId,u))return;const m=i.baseStats(e.stats,e.equipIds);e.equipIds[u]=p,e.stats=i.equippedStats(m,e.equipIds),e.equipNames[u]=i.getItemName(p),o.characters[t]||(o.characters[t]={}),o.characters[t].equipIds||(o.characters[t].equipIds=e.equipIds.slice()),o.characters[t].equipIds[u]=p,o.characters[t].stats={...e.stats},y(e),O(e.calcStats),a.querySelector(`[data-equip-icon="${u}"]`).innerHTML=P(p),h()}}),a.querySelectorAll(".input-class-lv").forEach(n=>{n.onchange=l=>{const u=parseInt(l.target.dataset.classIdx,10),p=l.target.value.trim(),m=p===""?255:Math.max(0,Math.min(25,parseInt(p,10)||0));e.classLevels[u]=m,e.classId===u&&m!==255&&(e.currentLevel=m),o.characters[t]||(o.characters[t]={}),o.characters[t].classLevels||(o.characters[t].classLevels=e.classLevels.slice()),o.characters[t].classLevels[u]=m,l.target.value=m===255?"":m,y(e),O(e.calcStats),h()}}),r("btnMaxCharClasses").onclick=()=>{e.classLevels=new Array(15).fill(25),e.currentLevel=25,o.characters[t]||(o.characters[t]={}),o.characters[t].classLevels=e.classLevels.slice(),y(e),A(t),h()}}function O(t){r("saveBattleStats")&&(r("saveBattleStats").innerHTML=B(t))}window.AressSaveEditorUI={init:z,render:()=>{z(),d&&V()},loadSampleSave:L}})();
