(function(){"use strict";const n=t=>document.getElementById(t),f=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),C=()=>typeof D>"u"?null:D,j=t=>`<i class="sprite-image portrait-sprite" role="img" aria-label="${f(t.name)}" style="--sprite-image:url(&quot;${AressSpritePath("portraits/FACE_SPRITE.webp")}&quot;);--sprite-size:1600% 1300%;--sprite-position:${t.id%16/15*100}% ${Math.floor(t.id/16)/12*100}%"></i>`,l=window.AressSaveCore,P=t=>t===65535?'<span class="save-item-empty" aria-hidden="true">—</span>':`<span class="item-icon item-sprite" aria-hidden="true" style="background-position:${t%16/15*100}% ${Math.floor(t/16)/23*100}%"></span>`;function k(t){const e=l.getItemPower(t);return l.getItemName(t)+[["atk",AressText.m108be1223b],["def",AressText.m9fe4d2ec5f],["mag",AressText.m4a28906b71],["amag",AressText.mfec3ae56cb]].map(([a,o])=>e[a]?` [${o}+${e[a]}]`:"").join("")}function y(t){t.stats.MOV=l.movement(t.classId,t.classLevels),t.stats.REN=l.weaponRange(t.equipIds[0]),t.calcStats=l.calculateDerivedStats(t.stats,t.equipIds,t.classId,t.classLevels)}function B(t){return'<dl class="battle-stats">'+[[AressText.m25d3b518a7,"HP","hp","txtHpTotal",65535,!0],[AressText.mcbd33bf106,"ATK","atk","txtAtkTotal",9999],[AressText.m0bdb68c0df,"MTK","mag","txtMagTotal",9999],[AressText.m30278366b4,"DEF","def","txtDefTotal",9999],[AressText.mef5c204d29,"MDF","ama","txtAmaTotal",9999],[AressText.mde2596ff85,"MOV","mov","txtMovTotal",5],[AressText.m5262a412ad,"REN","ren","txtRenTotal",5]].map(([a,o,p,s,i,r])=>{const u=p==="mov"||p==="ren"?`<span class="stat-pips ${p==="ren"?"stat-pips-range":""}" aria-hidden="true">${Array.from({length:5},(v,m)=>`<i class="${m<t[p]?"filled":""}"></i>`).join("")}</span>`:`<span class="stat-bar ${p==="hp"?"stat-bar-hp":""}" aria-hidden="true"><i style="width:${Math.min(100,t[p]/i*100)}%"></i></span>`;return`<div class="battle-stat ${r?"battle-stat-wide":""}"><dt>${a}<small class="stat-abbr">${o}</small></dt><dd id="${s}">${t[p].toLocaleString()}</dd>${u}</div>`}).join("")+"</dl>"}let J=null,E=null;const Q=AressSaveData.progressOptions;let d=null,R=null,U="",H="ARESS1.PRJ",x=1,q="party",g="",$=null,S="characters",M=!1,c={characters:{}};async function z(){const t=n("savePanel");t&&(t.dataset.rendered||(W(t),t.dataset.rendered="true"),J!==t&&(X(),J=t),d||(E||(E=L("assets/ARESS1.PRJ","ARESS1.PRJ")),await E,E=null),T())}async function L(t,e){try{const a=await fetch(t);if(!a.ok)throw new Error(AressText.mbb15f3c77c+t);const o=await a.arrayBuffer();_(o,e)}catch(a){alert(AressText.m5a7c8e3793+a.message)}}function _(t,e){try{const a=new Uint8Array(t),o=l.parseSave(a);R=a,H=e||"ARESS1.PRJ",x=Number(/^ARESS([1-5])\.PRJ$/i.exec(H)?.[1]||1),c={characters:{}},d=o,U=o.title,I(),V()}catch(a){alert(AressText.m5a22ffffc3+a.message)}}function W(t){t.innerHTML=`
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
              <select id="inputSaveProgress">${Q.map(e=>`<option value="${e.code}">${e.code} — ${f(e.label)}</option>`).join("")}</select>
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
        <select id="inventoryCategory" aria-label="${AressText.m6f1249bcea}"><option value="">${AressText.m5de8adf783}</option>${[...new Set(Object.values(l.ITEM_RULES).filter(e=>!e[1]).map(e=>e[4]))].map(e=>`<option>${f(e)}</option>`).join("")}</select>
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
    `}function X(){const t=n("saveFileInput");n("btnUploadSave").onclick=()=>t.click(),t.onchange=s=>{const i=s.target.files[0];if(!i)return;const r=new FileReader;r.onload=u=>_(u.target.result,i.name),r.onerror=()=>alert(AressText.m0f4954348b),r.readAsArrayBuffer(i),s.target.value=""},n("btnLoadSample1").onclick=()=>L("assets/ARESS1.PRJ","ARESS1.PRJ"),n("btnLoadSample0").onclick=()=>L("assets/ARESS0.PRJ","ARESS1.PRJ"),ae(),n("savePanel").querySelectorAll("[data-save-edit]").forEach(s=>{s.onclick=()=>te(s.dataset.saveEdit)});const e=n("saveDropzone");let a=0;const o=()=>{a=0,e.hidden=!0},p=s=>!n("savePanel").hidden&&[...s.dataTransfer?.types||[]].includes("Files");document.addEventListener("dragenter",s=>{p(s)&&(s.preventDefault(),a++,e.hidden=!1)}),document.addEventListener("dragover",s=>{p(s)&&(s.preventDefault(),s.dataTransfer.dropEffect="copy",e.hidden=!1)}),document.addEventListener("dragleave",s=>{p(s)&&(--a<=0||!s.relatedTarget)&&o()}),document.addEventListener("drop",async s=>{if(!p(s))return;s.preventDefault(),o();const i=s.dataTransfer.files[0];i&&_(await i.arrayBuffer(),i.name)}),document.addEventListener("dragend",o),document.addEventListener("keydown",s=>{s.key==="Escape"&&(o(),I())}),n("inputSaveSlot").onchange=s=>{x=[1,2,3,4,5].includes(Number(s.target.value))?Number(s.target.value):1},n("inputSaveTitle").oninput=n("inputSaveTitle").onchange=s=>{s.isComposing||(s.target.value=l.limitTitle(s.target.value),d&&s.target.value!==U?c.title=s.target.value:delete c.title,d&&(d.title=s.target.value))},n("inputSaveTitle").oncompositionend=()=>n("inputSaveTitle").dispatchEvent(new Event("input")),n("inputSaveMoney").oninput=n("inputSaveMoney").onchange=s=>{const i=s.target.valueAsNumber;!Number.isFinite(i)&&s.type==="input"||(c.money=Number.isFinite(i)?Math.max(0,Math.min(65535,Math.trunc(i))):0,s.target.value=c.money,d&&(d.money=c.money))},n("btnMaxMoney").onclick=()=>{n("inputSaveMoney").value=65535,n("inputSaveMoney").dispatchEvent(new Event("change"))},n("inputSaveDonation").oninput=n("inputSaveDonation").onchange=s=>{const i=s.target.valueAsNumber;!Number.isFinite(i)&&s.type==="input"||(c.donationCount=Number.isFinite(i)?Math.max(0,Math.min(99,Math.trunc(i))):0,s.target.value=c.donationCount,d&&(d.donationCount=c.donationCount))},n("inputSaveProgress").onchange=s=>{const i=parseInt(s.target.value,10);c.mainProgress=Math.max(0,Math.min(65535,isNaN(i)?0:i)),d&&(d.mainProgress=c.mainProgress)},n("btnDownloadSave").onclick=()=>{if(!d||!R){alert(AressText.mf627d15f7b);return}try{Z();const s=l.patchSave(R,c);l.downloadSave(s,`ARESS${[1,2,3,4,5].includes(x)?x:1}.PRJ`)}catch(s){alert(AressText.maf7aae76b5+s.message)}},document.querySelectorAll(".roster-tab").forEach(s=>{s.onclick=()=>{document.querySelectorAll(".roster-tab").forEach(i=>{i.classList.toggle("selected",i===s),i.setAttribute("aria-pressed",String(i===s))}),q=s.dataset.tab,h()}}),n("rosterSearch").oninput=s=>{g=s.target.value.trim().toLowerCase(),h()},n("btnMaxPartyStats").onclick=()=>{d&&confirm(AressText.m84e8afc41b)&&(d.characters.forEach(s=>{if(s.inParty){c.characters[s.id]||(c.characters[s.id]={}),c.characters[s.id].stats||(c.characters[s.id].stats={});const i=l.baseStats(s.stats,s.equipIds);l.STAT_KEYS.forEach(r=>{r!=="MOV"&&r!=="REN"&&(i[r]=l.STAT_LIMITS[r])}),s.stats=l.equippedStats(i,s.equipIds),c.characters[s.id].stats={...s.stats},y(s)}}),h(),$!=null&&A($))},n("btnMaxPartyClasses").onclick=()=>{d&&confirm(AressText.md5e168bba2)&&(d.characters.forEach(s=>{s.inParty&&(c.characters[s.id]||(c.characters[s.id]={}),s.classLevels=new Array(15).fill(25),s.currentLevel=25,c.characters[s.id].classLevels=s.classLevels.slice(),y(s))}),h(),$!=null&&A($))},n("saveDrawer").onclick=s=>{s.target===n("saveDrawer")&&I()}}function Z(){if(n("inputSaveTitle")&&n("inputSaveTitle").dispatchEvent(new Event("change")),n("inputSaveMoney")&&n("inputSaveMoney").dispatchEvent(new Event("change")),n("inputSaveDonation")&&n("inputSaveDonation").dispatchEvent(new Event("change")),n("inputSaveProgress")){const t=parseInt(n("inputSaveProgress").value,10),e=Math.max(0,Math.min(65535,isNaN(t)?0:t)),a=d.raw[23]|d.raw[24]<<8,o=d.raw[20]|d.raw[21]<<8;(e!==a||c.mainProgress!==void 0||e<=71&&o!==l.unlockedLocations(e))&&(c.mainProgress=e)}if(d){const t=ee().map(a=>a.id),e=d.partyIds.slice(0,d.partySize);JSON.stringify(t)!==JSON.stringify(e)?c.partyIds=t:delete c.partyIds}}function V(){if(d){if(n("inputSaveSlot").value=x,n("inputSaveTitle").value=l.limitTitle(d.title||""),n("inputSaveMoney").value=d.money!=null?d.money:0,n("inputSaveDonation").value=Math.min(99,d.donationCount||0),n("inputSaveProgress")){const t=d.mainProgress??0;n("inputSaveProgress").querySelector(`option[value="${t}"]`)||n("inputSaveProgress").add(new Option(`${t} — ${AressText.m8f5abed680}`,t)),n("inputSaveProgress").value=t}d.characters.forEach(K),G(),h()}}function G(){if(!d)return;const t=d.characters.filter(e=>e.inParty);n("tabPartyNum").textContent=t.length,n("tabNonPartyNum").textContent=d.characters.filter(e=>l.characterState(e)==="nonparty").length,n("tabDeadNum").textContent=d.characters.filter(e=>l.characterState(e)==="dead").length,T()}function ee(){return d?[...new Set([...d.partyIds.slice(0,d.partySize),...d.characters.map(e=>e.id)])].map(e=>d.characters[e]).filter(e=>e?.inParty):[]}function te(t){S=t==="inventory"?"inventory":"characters",I(),n("saveCharactersPane").hidden=S!=="characters",n("saveInventoryPane").hidden=S!=="inventory",n("saveCharacterFilters").hidden=S!=="characters",n("saveInventoryFilters").hidden=S!=="inventory",n("savePanel").querySelectorAll("[data-save-edit]").forEach(e=>{const a=e.dataset.saveEdit===S;e.classList.toggle("selected",a),e.setAttribute("aria-pressed",String(a))}),S==="inventory"&&T()}function F(t){const e=l.ITEM_RULES[t],a=n("inventorySearch").value.trim().toLowerCase(),o=n("inventoryCategory").value;return(!a||(l.getItemName(t)+" "+(e?.[3]||"")).toLowerCase().includes(a))&&(!o||e?.[4]===o)}function w(){const t=new Map;for(const e of d.inventory)t.set(e.itemId,(t.get(e.itemId)||0)+1);return t}function T(t=!1){if(!(!d||S!=="inventory"||!n("saveInventoryList")||M)){M=!0;try{const e=w(),a=[...e].filter(([r])=>F(r)).sort((r,u)=>r[0]-u[0]),o=l.INVENTORY_LIMIT-d.inventory.length,p=n("inventoryItem"),s=p.value,i=Object.keys(l.ITEM_RULES).map(Number).filter(r=>!l.ITEM_RULES[r][1]&&F(r));if(p.innerHTML=i.map(r=>`<option value="${r}">${f(k(r))}</option>`).join(""),s!==""&&i.includes(Number(s))&&(p.value=s),p.disabled=!i.length,n("inventoryAddCount").max=Math.max(1,o),n("inventoryAddCount").value=Math.max(1,Math.min(Math.max(1,o),Number(n("inventoryAddCount").value)||1)),n("btnAddInventory").disabled=!o||!i.length,n("btnClearInventory").disabled=!a.some(([r])=>l.canRemoveInventoryItem(r)),t===!0){n("saveInventoryList").querySelectorAll("[data-inventory-quantity]").forEach(r=>{const u=Number(r.dataset.inventoryQuantity),v=e.get(u);r.value=v,r.min=l.canRemoveInventoryItem(u)?0:v,r.max=v+o});return}n("saveInventoryList").innerHTML=a.length?a.map(([r,u])=>{const v=l.ITEM_RULES[r],m=l.canRemoveInventoryItem(r),b=v?.[4]||AressText.mb22a663aee,ie=v?v[2]?`${v[2].toLocaleString()} G`:AressText.m456448b50c:AressText.m7d75a463ec;return`<article class="save-inventory-card" data-inventory-id="${r}">
        <button class="save-inventory-remove" data-inventory-clear="${r}" aria-label="${AressText.m6135d4159e}${f(l.getItemName(r))}" title="${AressText.m6135d4159e}${f(l.getItemName(r))}" ${m?"":"disabled"}>×</button>
        <div class="save-inventory-card-heading">${v?P(r):'<span class="save-item-empty">—</span>'}<h3>${v&&!v[1]?`<button class="save-inventory-name" data-jump-item="${r}">${f(l.getItemName(r))}</button>`:f(l.getItemName(r))}</h3></div>
        <div class="save-inventory-card-meta"><div class="save-inventory-labels"><span>${f(b)}</span><span>${ie}</span></div>
          <input type="number" data-inventory-quantity="${r}" aria-label="${f(l.getItemName(r))}${AressText.mbe547beabf}" min="${m?0:u}" max="${u+o}" value="${u}"></div>
      </article>`}).join(""):AressText.m6b4c186b5e}finally{M=!1}}}function Y(t,e){c.inventory||(c.inventory=[]);const a=c.inventory.find(o=>o.slot===t);a?a.itemId=e:c.inventory.push({slot:t,itemId:e})}function N(t,e,a=!0){if(!d)return;const o=d.inventory,p=o.filter(v=>v.itemId===t).length,s=!!l.ITEM_RULES[t]&&!l.ITEM_RULES[t][1],i=l.canRemoveInventoryItem(t)?0:p,r=s?p+l.INVENTORY_LIMIT-o.length:p,u=Math.max(i,Math.min(r,Math.trunc(Number(e)||0)));if(u>p){const v=new Set(o.map(b=>b.slot));let m=u-p;for(let b=0;m&&b<l.INVENTORY_LIMIT;b++)v.has(b)||(o.push({slot:b,itemId:t,name:l.getItemName(t)}),Y(b,t),m--)}else if(u<p){let v=p-u;for(let m=o.length-1;v&&m>=0;m--)o[m].itemId===t&&(Y(o[m].slot,65535),o.splice(m,1),v--)}a&&T()}function ae(){for(const t of["inventorySearch","inventoryCategory"])n(t).addEventListener(t==="inventorySearch"?"input":"change",T);n("btnResetInventoryFilters").onclick=()=>{n("inventorySearch").value="",n("inventoryCategory").value="",T()},n("btnAddInventory").onclick=()=>{const t=Number(n("inventoryItem").value);if(n("btnAddInventory").disabled||!d)return;const e=w().get(t)||0,a=Math.max(1,Math.trunc(Number(n("inventoryAddCount").value)||1));N(t,e+a)},n("saveInventoryList").onclick=t=>{const e=t.target.closest("button");if(!e||e.disabled)return;const a=e.closest("[data-inventory-id]"),o=Number(a.dataset.inventoryId);e.hasAttribute("data-inventory-clear")&&N(o,0)},n("saveInventoryList").onchange=t=>{if(M)return;const e=t.target.closest("[data-inventory-quantity]");if(!e)return;const a=Number(e.dataset.inventoryQuantity);N(a,e.value,!1),T((w().get(a)||0)>0)},n("btnClearInventory").onclick=()=>{if(!d)return;const t=[...w()].filter(([a])=>F(a)&&l.canRemoveInventoryItem(a)),e=t.reduce((a,[,o])=>a+o,0);if(!(!e||!confirm(`${AressText.m2647910f6f} ${e} ${AressText.m902a447ac9}？`))){for(const[a]of t)N(a,0,!1);T()}}}function se(t,e){const a=d.characters[t];t===0||!a||(a.statusByte=e==="dead"?a.statusByte|128:a.statusByte&127,c.characters[t]||(c.characters[t]={}),c.characters[t].statusByte=a.statusByte,ne(t,e==="party"))}function ne(t,e){const a=d?.characters[t];!a||t===0&&!e||(a.inParty=e,G(),h(),$!=null&&A($))}function h(){const t=n("saveCharGrid");if(!t||!d)return;let e=d.characters.slice();if(q==="party"?e=e.filter(a=>a.inParty):q==="nonparty"?e=e.filter(a=>l.characterState(a)==="nonparty"):q==="dead"&&(e=e.filter(a=>l.characterState(a)==="dead")),g&&(e=e.filter(a=>a.name.toLowerCase().includes(g)||a.shortName.toLowerCase().includes(g)||a.className.toLowerCase().includes(g))),!e.length){t.innerHTML=AressText.ma48de35861;return}t.innerHTML=e.map(a=>{const o=a.calcStats;return`
        <article class="save-char-card ${a.inParty?"in-party":""}" data-char-id="${a.id}" tabindex="0" role="button" aria-label="${AressText.me0d4485966}${f(a.name)}">
          <div class="card-top">
            <div class="card-portrait-wrap">
              ${j(a)}
            </div>
            <div class="card-title-wrap">
              <h3 class="card-char-name">${f(a.name)}${l.characterState(a)==="dead"?AressText.md210cd6a32:""}</h3>
              <div class="card-char-meta">
                <span>Lv.${a.currentLevel}</span>
                <span>${f(a.className)}</span>

              </div>
            </div>
          </div>

          <div class="card-stat-bars">
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m25d3b518a7}</span>
              <span class="card-stat-val">${o.hp.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.mcbd33bf106}</span>
              <span class="card-stat-val">${o.atk.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m30278366b4}</span>
              <span class="card-stat-val">${o.def.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m0bdb68c0df}</span>
              <span class="card-stat-val">${o.mag.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.mef5c204d29}</span>
              <span class="card-stat-val">${o.ama.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m769647fa36}</span>
              <span class="card-stat-val">${o.mov}</span>
            </div>
          </div>
        </article>
      `}).join(""),t.querySelectorAll(".save-char-card").forEach(a=>{a.onkeydown=o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),a.click())},a.onclick=()=>{const o=Number(a.dataset.charId);re(o)}})}function re(t){$=t,A(t),n("saveDrawer").hidden=!1,n("btnCloseDrawer").focus()}function I(){$=null,n("saveDrawer")&&(n("saveDrawer").hidden=!0),h()}function K(t){const e=l.baseStats(t.stats,t.equipIds),a=t.equipIds.map((o,p)=>l.canEquip(o,t.classId,p)?o:65535);a.every((o,p)=>o===t.equipIds[p])||(t.equipIds=a,t.equipNames=a.map(l.getItemName),t.stats=l.equippedStats(e,a),c.characters[t.id]||(c.characters[t.id]={}),Object.assign(c.characters[t.id],{equipIds:a.slice(),stats:{...t.stats}}),y(t))}function A(t){const e=d.characters[t];if(!e)return;const a=n("saveDrawerPanel"),o=e.calcStats,p=l.CLASS_NAMES.map((i,r)=>`<option value="${r}" ${e.classId===r?"selected":""}>${i}</option>`).join("");function s(i,r,u){let v=`<option value="65535" ${r===65535?"selected":""}>（${AressText.m527c6244d3}）</option>`;return C()&&C().item_names&&C().item_names.forEach((m,b)=>{l.canEquip(b,e.classId,i)&&!l.ITEM_RULES[b]?.[1]&&(v+=`<option value="${b}" ${r===b?"selected":""}>${f(k(b))}</option>`)}),`<div class="save-equip-control"><span data-equip-icon="${i}">${P(r)}</span><select class="equip-select" data-slot="${i}" aria-label="${AressText.mf156ccd78f}">${v}</select></div>`}a.innerHTML=`
      <div class="drawer-header profile-heading character-profile-heading">
        <div class="drawer-char-header">
          <div class="drawer-portrait">${j(e)}</div>
          <div class="drawer-char-info">
            <div class="save-name-row"><h2>${f(e.name)}</h2><select id="selCharacterState" aria-label="${AressText.m3be4a077e9}" ${e.id===0?"disabled":""}>${[["party",AressText.m4ac953404a],["dead",AressText.m82d3130fa5],["nonparty",AressText.m71a1f1c82c]].map(([i,r])=>`<option value="${i}" ${l.characterState(e)===i?"selected":""}>${r}</option>`).join("")}</select></div>
            <dl class="character-identity">
              <div><dt>${AressText.m50b5b1d2ab}</dt><dd>${f(e.fullName||e.name)}</dd></div>
              <div><dt>${AressText.m5f276e7a9b}</dt><dd>${e.sex}</dd></div>
              <div><dt>${AressText.mb13977d1ca}</dt><dd>${e.age}</dd></div>

              <div><dt>${AressText.m20136656da}</dt><dd data-save-race>${f(e.raceName)}</dd></div>
              <div><dt>${AressText.m643ec7b83b}</dt><dd><select id="selDrawerClass">${p}</select></dd></div>
            </dl>
          </div>
        </div>
        <button id="btnCloseDrawer" class="drawer-close" aria-label="${AressText.mc7fdddf79e}">×</button>
      </div>
      <div id="saveBattleStats">${B(o)}</div>
      <section class="formula-section-card character-attributes">
        <h3><span>${AressText.me88a4ac951}</span><button id="btnMaxCharStats" class="btn-subtle">${AressText.m8e71901ec7}</button></h3>
        <div class="stats-edit-grid">
          ${l.STAT_KEYS.filter(i=>!["MOV","REN"].includes(i)).map(i=>{const r=l.baseStats(e.stats,e.equipIds)[i];return`<div class="stat-edit-box"><label for="saveStat-${i}">${l.STAT_NAMES[i]}</label><div class="stat-edit-value"><span data-stat-display="${i}">${r}</span><input id="saveStat-${i}" type="number" class="input-stat" data-stat="${i}" aria-label="${l.STAT_NAMES[i]}" min="0" max="${l.STAT_LIMITS[i]}" value="${r}"></div></div>`}).join("")}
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
          ${l.CLASS_NAMES.map((i,r)=>{const u=e.classLevels[r],v=u!==255;return`
              <div class="class-level-item ${v?"unlocked":""}">
                <span>${i}</span>
                <div class="class-level-inputs">
                  <label style="font-size:16px;color:var(--muted);">Lv</label>
                  <input type="number" class="input-class-lv" data-class-idx="${r}" min="0" max="25" value="${v?u:""}" placeholder="${AressText.m5a85554cd7}">
                </div>
              </div>
            `}).join("")}
        </div>
      </section>
    `,n("btnCloseDrawer").onclick=I,n("btnStrongestEquipment").onclick=()=>{var r;const i=l.baseStats(e.stats,e.equipIds);for(let u=0;u<3;u++){const m=[...a.querySelector(`.equip-select[data-slot="${u}"]`).options].find(b=>b.value!=="65535");e.equipIds[u]=m?Number(m.value):65535}e.equipNames=e.equipIds.map(l.getItemName),e.stats=l.equippedStats(i,e.equipIds),(r=c.characters)[t]||(r[t]={}),Object.assign(c.characters[t],{equipIds:e.equipIds.slice(),stats:{...e.stats}}),y(e),h(),A(t)},n("selCharacterState").onchange=i=>se(t,i.target.value),n("selDrawerClass").onchange=i=>{const r=parseInt(i.target.value,10);e.classId=r,e.className=l.CLASS_NAMES[r]||`${AressText.m643ec7b83b} #${r}`,e.classLevels[r]===255&&(e.classLevels[r]=0),e.currentLevel=e.classLevels[r],K(e),c.characters[t]||(c.characters[t]={}),c.characters[t].classId=r,c.characters[t].classLevels=e.classLevels.slice(),y(e),A(t),h()},a.querySelectorAll(".input-stat").forEach(i=>{i.oninput=r=>{const u=r.target.dataset.stat,v=Math.max(0,Math.min(l.STAT_LIMITS[u],parseInt(r.target.value,10)||0)),m=l.baseStats(e.stats,e.equipIds);m[u]=v,e.stats=l.equippedStats(m,e.equipIds),r.target.value=v,a.querySelector(`[data-stat-display="${u}"]`).textContent=v,c.characters[t]||(c.characters[t]={}),c.characters[t].stats||(c.characters[t].stats={}),c.characters[t].stats={...e.stats},y(e),O(e.calcStats),h()}}),n("btnMaxCharStats").onclick=()=>{const i=l.baseStats(e.stats,e.equipIds);l.STAT_KEYS.forEach(r=>{r!=="MOV"&&r!=="REN"&&(i[r]=l.STAT_LIMITS[r])}),e.stats=l.equippedStats(i,e.equipIds),c.characters[t]||(c.characters[t]={}),c.characters[t].stats=Object.assign({},e.stats),y(e),A(t)},a.querySelectorAll(".equip-select").forEach(i=>{i.onchange=r=>{const u=parseInt(r.target.dataset.slot,10),v=parseInt(r.target.value,10);if(!l.canEquip(v,e.classId,u))return;const m=l.baseStats(e.stats,e.equipIds);e.equipIds[u]=v,e.stats=l.equippedStats(m,e.equipIds),e.equipNames[u]=l.getItemName(v),c.characters[t]||(c.characters[t]={}),c.characters[t].equipIds||(c.characters[t].equipIds=e.equipIds.slice()),c.characters[t].equipIds[u]=v,c.characters[t].stats={...e.stats},y(e),O(e.calcStats),a.querySelector(`[data-equip-icon="${u}"]`).innerHTML=P(v),h()}}),a.querySelectorAll(".input-class-lv").forEach(i=>{i.onchange=r=>{const u=parseInt(r.target.dataset.classIdx,10),v=r.target.value.trim(),m=v===""?255:Math.max(0,Math.min(25,parseInt(v,10)||0));e.classLevels[u]=m,e.classId===u&&m!==255&&(e.currentLevel=m),c.characters[t]||(c.characters[t]={}),c.characters[t].classLevels||(c.characters[t].classLevels=e.classLevels.slice()),c.characters[t].classLevels[u]=m,r.target.value=m===255?"":m,y(e),O(e.calcStats),h()}}),n("btnMaxCharClasses").onclick=()=>{e.classLevels=new Array(15).fill(25),e.currentLevel=25,c.characters[t]||(c.characters[t]={}),c.characters[t].classLevels=e.classLevels.slice(),y(e),A(t),h()}}function O(t){n("saveBattleStats")&&(n("saveBattleStats").innerHTML=B(t))}window.AressSaveEditorUI={init:z,render:()=>{z(),d&&V()},loadSampleSave:L}})();
