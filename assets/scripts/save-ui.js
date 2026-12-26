(function(){"use strict";const s=e=>document.getElementById(e),b=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),P=()=>typeof D>"u"?null:D,j=e=>`<i class="sprite-image portrait-sprite" role="img" aria-label="${b(e.name)}" style="--sprite-image:url(&quot;${AressSpritePath("portraits/FACE_SPRITE.webp")}&quot;);--sprite-size:1600% 1300%;--sprite-position:${e.id%16/15*100}% ${Math.floor(e.id/16)/12*100}%"></i>`,l=window.AressSaveCore,R=e=>l.ITEM_RULES[e]?`<span class="item-icon item-sprite" aria-hidden="true" style="background-position:${e%16/15*100}% ${Math.floor(e/16)/23*100}%"></span>`:'<span class="save-item-empty" aria-hidden="true">—</span>';function B(e){const t=l.getItemPower(e);return l.getItemName(e)+[["atk",AressText.m108be1223b],["def",AressText.m9fe4d2ec5f],["mag",AressText.m4a28906b71],["amag",AressText.mfec3ae56cb]].map(([a,i])=>t[a]?` [${i}+${t[a]}]`:"").join("")}function y(e){e.stats.MOV=l.movement(e.classId,e.classLevels),e.stats.REN=l.weaponRange(e.equipIds[0]),e.calcStats=l.calculateDerivedStats(e.stats,e.equipIds,e.classId,e.classLevels)}function J(e){var a,i;const t=l.baseStats(e.stats,e.equipIds);l.STAT_KEYS.forEach(v=>{v!=="MOV"&&v!=="REN"&&(t[v]=l.STAT_LIMITS[v])}),e.stats=l.equippedStats(t,e.equipIds),(a=c.characters)[i=e.id]??(a[i]={}),c.characters[e.id].stats={...e.stats},y(e)}function U(e){var t,a;e.classLevels=new Array(15).fill(25),e.currentLevel=25,(t=c.characters)[a=e.id]??(t[a]={}),c.characters[e.id].classLevels=e.classLevels.slice(),y(e)}function z(e){return'<dl class="battle-stats">'+[[AressText.m25d3b518a7,"HP","hp","txtHpTotal",65535,!0],[AressText.mcbd33bf106,"ATK","atk","txtAtkTotal",9999],[AressText.m0bdb68c0df,"MTK","mag","txtMagTotal",9999],[AressText.m30278366b4,"DEF","def","txtDefTotal",9999],[AressText.mef5c204d29,"MDF","ama","txtAmaTotal",9999],[AressText.mde2596ff85,"MOV","mov","txtMovTotal",5],[AressText.m5262a412ad,"REN","ren","txtRenTotal",5]].map(([a,i,v,r,n,o])=>{const u=v==="mov"||v==="ren"?`<span class="stat-pips ${v==="ren"?"stat-pips-range":""}" aria-hidden="true">${Array.from({length:5},(p,m)=>`<i class="${m<e[v]?"filled":""}"></i>`).join("")}</span>`:`<span class="stat-bar ${v==="hp"?"stat-bar-hp":""}" aria-hidden="true"><i style="width:${Math.min(100,e[v]/n*100)}%"></i></span>`;return`<div class="battle-stat ${o?"battle-stat-wide":""}"><dt>${a}<small class="stat-abbr">${i}</small></dt><dd id="${r}">${e[v].toLocaleString()}</dd>${u}</div>`}).join("")+"</dl>"}let H=null,g=null;const ee=AressSaveData.progressOptions;let d=null,_=null,V="",G="ARESS1.PRJ",A=1,I="party",q="",$=null,S="characters",M=!1,c={characters:{}};async function Y(){const e=s("savePanel");e&&(e.dataset.rendered||(ae(e),e.dataset.rendered="true"),H!==e&&(se(),H=e),d||await(g||L("assets/ARESS1.PRJ","ARESS1.PRJ")),T())}function L(e,t){return F(fetch(e).then(a=>{if(!a.ok)throw new Error(AressText.mbb15f3c77c+e);return a.arrayBuffer()}),t)}function F(e,t){const a=e.then(i=>{g===a&&te(i,t)}).catch(i=>{g===a&&alert(AressText.m5a7c8e3793+i.message)}).finally(()=>{g===a&&(g=null)});return g=a,a}function te(e,t){try{const a=new Uint8Array(e),i=l.parseSave(a);_=a,G=t||"ARESS1.PRJ",A=Number(/^ARESS([1-5])\.PRJ$/i.exec(G)?.[1]||1),c={characters:{}},d=i,V=i.title,E(),K()}catch(a){alert(AressText.m5a22ffffc3+a.message)}}function ae(e){e.innerHTML=`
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
            <div class="meta-input-group"><select id="inputSaveSlot">${[1,2,3,4,5].map(t=>`<option value="${t}">${t} ${AressText.mf0202b2137}</option>`).join("")}</select></div>
          </div>
          <div class="meta-field">
            <label>${AressText.m82449db446}</label>
            <div class="meta-input-group">
              <input type="text" id="inputSaveTitle" maxlength="18" placeholder="${AressText.m6cc81f055f}">
            </div>
          </div>

          <div class="meta-field">
            <div class="save-money-heading"><label>${AressText.me17711366f}</label><button id="btnMaxMoney" class="btn-subtle" title="${AressText.m5811464c44}">${AressText.m3836a4f218}</button></div>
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
              <select id="inputSaveProgress">${ee.map(t=>`<option value="${t.code}">${t.code} — ${b(t.label)}</option>`).join("")}</select>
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
        <input type="search" id="rosterSearch" aria-keyshortcuts="/" class="roster-search" placeholder="${AressText.m7a66be6313}">
      </div>
      <div id="saveInventoryFilters" class="save-inventory-toolbar" hidden>
        <input id="inventorySearch" type="search" aria-keyshortcuts="/" placeholder="${AressText.ma96c816caf}" aria-label="${AressText.m261d1c5e34}">
        <select id="inventoryCategory" aria-label="${AressText.m6f1249bcea}"><option value="">${AressText.m5de8adf783}</option>${[...new Set(Object.values(l.ITEM_RULES).filter(t=>!t[1]).map(t=>t[4]))].map(t=>`<option>${b(t)}</option>`).join("")}</select>
        <button id="btnResetInventoryFilters">${AressText.mb9465bfd2f}</button>
        <button id="btnClearInventory">${AressText.m063eb2b20e}</button>
      </div>
      </div>
      <section id="saveCharactersPane" aria-label="${AressText.m0589c51ba8}">
      <!-- ${AressText.mc88c58700f} -->
      <div class="save-roster-toolbar">
        <div class="roster-quick-tools">
          <button id="btnMaxPartyStats" class="btn-subtle" title="${AressText.m7c7d67a4bb}">${AressText.m61adbeddde}</button>
          <button id="btnMaxPartyClasses" class="btn-subtle" title="${AressText.maec669c2cd}">${AressText.m09663aa253}</button>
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
    `}function se(){const e=s("saveFileInput");s("btnUploadSave").onclick=()=>e.click(),e.onchange=r=>{const n=r.target.files[0];n&&(F(n.arrayBuffer(),n.name),r.target.value="")},s("btnLoadSample1").onclick=()=>L("assets/ARESS1.PRJ","ARESS1.PRJ"),s("btnLoadSample0").onclick=()=>L("assets/ARESS0.PRJ","ARESS1.PRJ"),le(),s("savePanel").querySelectorAll("[data-save-edit]").forEach(r=>{r.onclick=()=>ie(r.dataset.saveEdit)});const t=s("saveDropzone");let a=0;const i=()=>{a=0,t.hidden=!0},v=r=>!s("savePanel").hidden&&[...r.dataTransfer?.types||[]].includes("Files");document.addEventListener("dragenter",r=>{v(r)&&(r.preventDefault(),a++,t.hidden=!1)}),document.addEventListener("dragover",r=>{v(r)&&(r.preventDefault(),r.dataTransfer.dropEffect="copy",t.hidden=!1)}),document.addEventListener("dragleave",r=>{v(r)&&(--a<=0||!r.relatedTarget)&&i()}),document.addEventListener("drop",r=>{if(!v(r))return;r.preventDefault(),i();const n=r.dataTransfer.files[0];n&&F(n.arrayBuffer(),n.name)}),document.addEventListener("dragend",i),document.addEventListener("keydown",r=>{r.key==="Escape"&&(i(),E())}),s("inputSaveSlot").onchange=r=>{A=[1,2,3,4,5].includes(Number(r.target.value))?Number(r.target.value):1},s("inputSaveTitle").oninput=s("inputSaveTitle").onchange=r=>{r.isComposing||(r.target.value=l.limitTitle(r.target.value),d&&r.target.value!==V?c.title=r.target.value:delete c.title,d&&(d.title=r.target.value))},s("inputSaveTitle").oncompositionend=()=>s("inputSaveTitle").dispatchEvent(new Event("input")),s("inputSaveMoney").oninput=s("inputSaveMoney").onchange=r=>{const n=r.target.valueAsNumber;!Number.isFinite(n)&&r.type==="input"||(c.money=Number.isFinite(n)?Math.max(0,Math.min(65535,Math.trunc(n))):0,r.target.value=c.money,d&&(d.money=c.money))},s("btnMaxMoney").onclick=()=>{s("inputSaveMoney").value=65535,s("inputSaveMoney").dispatchEvent(new Event("change"))},s("inputSaveDonation").oninput=s("inputSaveDonation").onchange=r=>{const n=r.target.valueAsNumber;!Number.isFinite(n)&&r.type==="input"||(c.donationCount=Number.isFinite(n)?Math.max(0,Math.min(99,Math.trunc(n))):0,r.target.value=c.donationCount,d&&(d.donationCount=c.donationCount))},s("inputSaveProgress").onchange=r=>{const n=parseInt(r.target.value,10);c.mainProgress=Math.max(0,Math.min(65535,isNaN(n)?0:n)),d&&(d.mainProgress=c.mainProgress)},s("btnDownloadSave").onclick=()=>{if(!d||!_){alert(AressText.mf627d15f7b);return}try{ne();const r=l.patchSave(_,c);l.downloadSave(r,`ARESS${[1,2,3,4,5].includes(A)?A:1}.PRJ`)}catch(r){alert(AressText.maf7aae76b5+r.message)}},document.querySelectorAll(".roster-tab").forEach(r=>{r.onclick=()=>{document.querySelectorAll(".roster-tab").forEach(n=>{n.classList.toggle("selected",n===r),n.setAttribute("aria-pressed",String(n===r))}),I=r.dataset.tab,h()}}),s("rosterSearch").oninput=r=>{q=r.target.value.trim().toLowerCase(),h()},s("btnMaxPartyStats").onclick=()=>{d&&confirm(AressText.m84e8afc41b)&&(d.characters.filter(r=>r.inParty).forEach(J),h(),$!=null&&x($))},s("btnMaxPartyClasses").onclick=()=>{d&&confirm(AressText.md5e168bba2)&&(d.characters.filter(r=>r.inParty).forEach(U),h(),$!=null&&x($))},s("saveDrawer").onclick=r=>{r.target===s("saveDrawer")&&E()}}function ne(){if(s("inputSaveTitle")&&s("inputSaveTitle").dispatchEvent(new Event("change")),s("inputSaveMoney")&&s("inputSaveMoney").dispatchEvent(new Event("change")),s("inputSaveDonation")&&s("inputSaveDonation").dispatchEvent(new Event("change")),s("inputSaveProgress")){const e=parseInt(s("inputSaveProgress").value,10),t=Math.max(0,Math.min(65535,isNaN(e)?0:e)),a=d.raw[23]|d.raw[24]<<8,i=d.raw[20]|d.raw[21]<<8;(t!==a||c.mainProgress!==void 0||t<=71&&i!==l.unlockedLocations(t))&&(c.mainProgress=t)}if(d){const e=re().map(a=>a.id),t=d.partyIds.slice(0,d.partySize);JSON.stringify(e)!==JSON.stringify(t)?c.partyIds=e:delete c.partyIds}}function K(){if(d){if(s("inputSaveSlot").value=A,s("inputSaveTitle").value=l.limitTitle(d.title||""),s("inputSaveMoney").value=d.money!=null?d.money:0,s("inputSaveDonation").value=Math.min(99,d.donationCount||0),s("inputSaveProgress")){const e=d.mainProgress??0;s("inputSaveProgress").querySelector(`option[value="${e}"]`)||s("inputSaveProgress").add(new Option(`${e} — ${AressText.m8f5abed680}`,e)),s("inputSaveProgress").value=e}Q(),h()}}function Q(){if(!d)return;const e=d.characters.filter(t=>t.inParty);s("tabPartyNum").textContent=e.length,s("tabNonPartyNum").textContent=d.characters.filter(t=>l.characterState(t)==="nonparty").length,s("tabDeadNum").textContent=d.characters.filter(t=>l.characterState(t)==="dead").length,T()}function re(){return d?[...new Set([...d.partyIds.slice(0,d.partySize),...d.characters.map(t=>t.id)])].map(t=>d.characters[t]).filter(t=>t?.inParty):[]}function ie(e){S=e==="inventory"?"inventory":"characters",E(),s("saveCharactersPane").hidden=S!=="characters",s("saveInventoryPane").hidden=S!=="inventory",s("saveCharacterFilters").hidden=S!=="characters",s("saveInventoryFilters").hidden=S!=="inventory",s("savePanel").querySelectorAll("[data-save-edit]").forEach(t=>{const a=t.dataset.saveEdit===S;t.classList.toggle("selected",a),t.setAttribute("aria-pressed",String(a))}),S==="inventory"&&T()}function W(){return{query:s("inventorySearch").value.trim().toLowerCase(),category:s("inventoryCategory").value}}function k(e,{query:t,category:a}){const i=l.ITEM_RULES[e];return(!t||(l.getItemName(e)+" "+(i?.[3]||"")).toLowerCase().includes(t))&&(!a||i?.[4]===a)}function w(){const e=new Map;for(const t of d.inventory)e.set(t.itemId,(e.get(t.itemId)||0)+1);return e}function T(e=!1){if(!(!d||S!=="inventory"||!s("saveInventoryList")||M)){M=!0;try{const t=w(),a=W(),i=[...t].filter(([n])=>k(n,a)).sort((n,o)=>n[0]-o[0]),v=l.INVENTORY_LIMIT-d.inventory.length,r=s("inventoryItem");if(r.dataset.query!==a.query||r.dataset.category!==a.category){const n=r.value,o=Object.keys(l.ITEM_RULES).map(Number).filter(u=>!l.ITEM_RULES[u][1]&&k(u,a));r.innerHTML=o.map(u=>`<option value="${u}">${b(B(u))}</option>`).join(""),n!==""&&o.includes(Number(n))&&(r.value=n),r.disabled=!o.length,r.dataset.query=a.query,r.dataset.category=a.category}if(s("inventoryAddCount").max=Math.max(1,v),s("inventoryAddCount").value=Math.max(1,Math.min(Math.max(1,v),Number(s("inventoryAddCount").value)||1)),s("btnAddInventory").disabled=!v||r.disabled,s("btnClearInventory").disabled=!i.some(([n])=>l.canRemoveInventoryItem(n)),e===!0){s("saveInventoryList").querySelectorAll("[data-inventory-quantity]").forEach(n=>{const o=Number(n.dataset.inventoryQuantity),u=t.get(o);n.value=u,n.min=n.readOnly?u:0,n.max=n.readOnly?u:u+v});return}s("saveInventoryList").innerHTML=i.length?i.map(([n,o])=>{const u=l.ITEM_RULES[n],p=l.canRemoveInventoryItem(n),m=u?.[4]||AressText.mb22a663aee,f=u?u[2]?`${u[2].toLocaleString()} G`:AressText.m456448b50c:AressText.m7d75a463ec,C=l.getItemName(n),Z=b(AressText.m1e67b468be.replace("{name}",()=>C)),ve=b(AressText.m9102c3f7bd.replace("{name}",()=>C));return`<article class="save-inventory-card" data-inventory-id="${n}">
        <button class="save-inventory-remove" data-inventory-clear="${n}" aria-label="${Z}" title="${Z}" ${p?"":"disabled"}>×</button>
        <div class="save-inventory-card-heading">${u?R(n):'<span class="save-item-empty">—</span>'}<h3>${u&&!u[1]?`<button class="save-inventory-name" data-jump-item="${n}">${b(C)}</button>`:b(C)}</h3></div>
        <div class="save-inventory-card-meta"><div class="save-inventory-labels"><span>${b(m)}</span><span>${f}</span></div>
          <input type="number" data-inventory-quantity="${n}" aria-label="${ve}" min="${p?0:o}" max="${p?o+v:o}" value="${o}" ${p?"":"readonly"}></div>
      </article>`}).join(""):AressText.m6b4c186b5e}finally{M=!1}}}function X(e,t){c.inventory||(c.inventory=[]);const a=c.inventory.find(i=>i.slot===e);a?a.itemId=t:c.inventory.push({slot:e,itemId:t})}function N(e,t,a=!0){if(!d)return;const i=d.inventory,v=i.filter(p=>p.itemId===e).length,r=!!l.ITEM_RULES[e]&&!l.ITEM_RULES[e][1],n=l.canRemoveInventoryItem(e)?0:v,o=r?v+l.INVENTORY_LIMIT-i.length:v,u=Math.max(n,Math.min(o,Math.trunc(Number(t)||0)));if(u>v){const p=new Set(i.map(f=>f.slot));let m=u-v;for(let f=0;m&&f<l.INVENTORY_LIMIT;f++)p.has(f)||(i.push({slot:f,itemId:e,name:l.getItemName(e)}),X(f,e),m--)}else if(u<v){let p=v-u;for(let m=i.length-1;p&&m>=0;m--)i[m].itemId===e&&(X(i[m].slot,65535),i.splice(m,1),p--)}a&&T()}function le(){for(const e of["inventorySearch","inventoryCategory"])s(e).addEventListener(e==="inventorySearch"?"input":"change",T);s("btnResetInventoryFilters").onclick=()=>{s("inventorySearch").value="",s("inventoryCategory").value="",T()},s("btnAddInventory").onclick=()=>{const e=Number(s("inventoryItem").value);if(s("btnAddInventory").disabled||!d)return;const t=w().get(e)||0,a=Math.max(1,Math.trunc(Number(s("inventoryAddCount").value)||1));N(e,t+a)},s("saveInventoryList").onclick=e=>{const t=e.target.closest("button");if(!t||t.disabled)return;const a=t.closest("[data-inventory-id]"),i=Number(a.dataset.inventoryId);t.hasAttribute("data-inventory-clear")&&N(i,0)},s("saveInventoryList").onchange=e=>{if(M)return;const t=e.target.closest("[data-inventory-quantity]");if(!t)return;const a=Number(t.dataset.inventoryQuantity);N(a,t.value,!1),T((w().get(a)||0)>0)},s("btnClearInventory").onclick=()=>{if(!d)return;const e=W(),t=[...w()].filter(([i])=>k(i,e)&&l.canRemoveInventoryItem(i)),a=t.reduce((i,[,v])=>i+v,0);if(!(!a||!confirm(AressText.mc92d0aaa6a.replace("{count}",a)))){for(const[i]of t)N(i,0,!1);T()}}}function oe(e,t){const a=d.characters[e];e===0||!a||(a.statusByte=t==="dead"?a.statusByte|128:a.statusByte&127,c.characters[e]||(c.characters[e]={}),c.characters[e].statusByte=a.statusByte,ce(e,t==="party"))}function ce(e,t){const a=d?.characters[e];!a||e===0&&!t||(a.inParty=t,Q(),h(),$!=null&&x($))}function h(){const e=s("saveCharGrid");if(!e||!d)return;let t=d.characters.slice();if(I==="party"?t=t.filter(a=>a.inParty):I==="nonparty"?t=t.filter(a=>l.characterState(a)==="nonparty"):I==="dead"&&(t=t.filter(a=>l.characterState(a)==="dead")),q&&(t=t.filter(a=>a.name.toLowerCase().includes(q)||a.shortName.toLowerCase().includes(q)||a.className.toLowerCase().includes(q))),!t.length){e.innerHTML=AressText.ma48de35861;return}e.innerHTML=t.map(a=>{const i=a.calcStats;return`
        <article class="save-char-card ${a.inParty?"in-party":""}" data-char-id="${a.id}" tabindex="0" role="button" aria-label="${b(AressText.mc4aa14fea6.replace("{name}",()=>a.name))}">
          <div class="card-top">
            <div class="card-portrait-wrap">
              ${j(a)}
            </div>
            <div class="card-title-wrap">
              <h3 class="card-char-name">${b(a.name)}${l.characterState(a)==="dead"?AressText.md210cd6a32:""}</h3>
              <div class="card-char-meta">
                <span>Lv.${a.currentLevel}</span>
                <span>${b(a.className)}</span>

              </div>
            </div>
          </div>

          <div class="card-stat-bars">
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m25d3b518a7}</span>
              <span class="card-stat-val">${i.hp.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.mcbd33bf106}</span>
              <span class="card-stat-val">${i.atk.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m30278366b4}</span>
              <span class="card-stat-val">${i.def.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m0bdb68c0df}</span>
              <span class="card-stat-val">${i.mag.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.mef5c204d29}</span>
              <span class="card-stat-val">${i.ama.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m769647fa36}</span>
              <span class="card-stat-val">${i.mov}</span>
            </div>
          </div>
        </article>
      `}).join(""),e.querySelectorAll(".save-char-card").forEach(a=>{a.onkeydown=i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),a.click())},a.onclick=()=>{const i=Number(a.dataset.charId);de(i)}})}function de(e){$=e,x(e),s("saveDrawer").hidden=!1,s("btnCloseDrawer").focus()}function E(){$=null,s("saveDrawer")&&(s("saveDrawer").hidden=!0),h()}function ue(e){const t=l.baseStats(e.stats,e.equipIds),a=e.equipIds.map((i,v)=>l.canEquip(i,e.classId,v)?i:65535);a.every((i,v)=>i===e.equipIds[v])||(e.equipIds=a,e.equipNames=a.map(l.getItemName),e.stats=l.equippedStats(t,a),c.characters[e.id]||(c.characters[e.id]={}),Object.assign(c.characters[e.id],{equipIds:a.slice(),stats:{...e.stats}}),y(e))}function x(e){const t=d.characters[e];if(!t)return;const a=s("saveDrawerPanel"),i=t.calcStats,v=l.CLASS_NAMES.map((n,o)=>`<option value="${o}" ${t.classId===o?"selected":""}>${n}</option>`).join("");function r(n,o){let u=o===65535,p=`<option value="65535" ${o===65535?"selected":""}>（${AressText.m527c6244d3}）</option>`;return P()&&P().item_names&&P().item_names.forEach((m,f)=>{l.canEquip(f,t.classId,n)&&!l.ITEM_RULES[f]?.[1]&&(o===f&&(u=!0),p+=`<option value="${f}" ${o===f?"selected":""}>${b(B(f))}</option>`)}),u||(p+=`<option value="${o}" selected disabled>${AressText.m94eeb315e0} · ${b(l.getItemName(o))}</option>`),`<div class="save-equip-control"><span data-equip-icon="${n}">${R(o)}</span><select class="equip-select" data-slot="${n}" aria-label="${AressText.mf156ccd78f}">${p}</select></div>`}a.innerHTML=`
      <div class="drawer-header profile-heading character-profile-heading">
        <div class="drawer-char-header">
          <div class="drawer-portrait">${j(t)}</div>
          <div class="drawer-char-info">
            <div class="save-name-row"><h2>${b(t.name)}</h2><select id="selCharacterState" aria-label="${AressText.m3be4a077e9}" ${t.id===0?"disabled":""}>${[["party",AressText.m4ac953404a],["dead",AressText.m82d3130fa5],["nonparty",AressText.m71a1f1c82c]].map(([n,o])=>`<option value="${n}" ${l.characterState(t)===n?"selected":""}>${o}</option>`).join("")}</select></div>
            ${t.shiftedOriginal?`<p>${AressText.mf52c68fbb4}</p>`:""}
            <dl class="character-identity">
              <div><dt>${AressText.m50b5b1d2ab}</dt><dd>${b(t.fullName||t.name)}</dd></div>
              <div><dt>${AressText.m5f276e7a9b}</dt><dd>${t.sex}</dd></div>
              <div><dt>${AressText.mb13977d1ca}</dt><dd>${t.age}</dd></div>

              <div><dt>${AressText.m20136656da}</dt><dd data-save-race>${b(t.raceName)}</dd></div>
              <div><dt>${AressText.m643ec7b83b}</dt><dd><select id="selDrawerClass">${v}</select></dd></div>
            </dl>
          </div>
        </div>
        <button id="btnCloseDrawer" class="drawer-close" aria-label="${AressText.mc7fdddf79e}">×</button>
      </div>
      <div id="saveBattleStats">${z(i)}</div>
      <section class="formula-section-card character-attributes">
        <h3><span>${AressText.me88a4ac951}</span><button id="btnMaxCharStats" class="btn-subtle">${AressText.m8e71901ec7}</button></h3>
        <div class="stats-edit-grid">
          ${l.STAT_KEYS.filter(n=>!["MOV","REN"].includes(n)).map(n=>{const o=l.baseStats(t.stats,t.equipIds)[n];return`<div class="stat-edit-box"><label for="saveStat-${n}">${l.STAT_NAMES[n]}</label><div class="stat-edit-value"><span data-stat-display="${n}">${o}</span><input id="saveStat-${n}" type="number" class="input-stat" data-stat="${n}" aria-label="${l.STAT_NAMES[n]}" min="0" max="${l.STAT_LIMITS[n]}" value="${o}"></div></div>`}).join("")}
        </div>
      </section>

      <!-- ${AressText.mccf5e16819} -->
      <section class="formula-section-card">
        <h3><span>${AressText.mccf5e16819}</span><button id="btnStrongestEquipment" class="btn-subtle">${AressText.mc65faec9aa}</button></h3>
        <div class="equip-slots-grid">
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m4fe131173e}</span>
            ${r(0,t.equipIds[0])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.mf511deb5e0}</span>
            ${r(1,t.equipIds[1])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m9bafd4cff5}</span>
            ${r(2,t.equipIds[2])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m7c89d6ebe1} 1</span>
            ${r(3,t.equipIds[3])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m7c89d6ebe1} 2</span>
            ${r(4,t.equipIds[4])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m7c89d6ebe1} 3</span>
            ${r(5,t.equipIds[5])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">${AressText.m7c89d6ebe1} 4</span>
            ${r(6,t.equipIds[6])}
          </div>
        </div>
      </section>

      <!-- 15 ${AressText.mc31fc36c9e} -->
      <section class="formula-section-card">
        <h3>
          <span>${AressText.m6777bd0265}</span>
          <button id="btnMaxCharClasses" class="btn-subtle" style="font-size:16px;padding:3px 8px;">${AressText.m86c2fce77c}</button>
        </h3>
        <div class="class-levels-grid">
          ${l.CLASS_NAMES.map((n,o)=>{const u=t.classLevels[o],p=u!==255;return`
              <div class="class-level-item ${p?"unlocked":""}">
                <span>${n}</span>
                <div class="class-level-inputs">
                  <label style="font-size:16px;color:var(--muted);">Lv</label>
                  <input type="number" class="input-class-lv" data-class-idx="${o}" min="0" max="25" value="${p?u:""}" placeholder="${AressText.m5a85554cd7}">
                </div>
              </div>
            `}).join("")}
        </div>
      </section>
    `,s("btnCloseDrawer").onclick=E,s("btnStrongestEquipment").onclick=()=>{var o;const n=l.baseStats(t.stats,t.equipIds);for(let u=0;u<3;u++){const m=[...a.querySelector(`.equip-select[data-slot="${u}"]`).options].find(f=>!f.disabled&&f.value!=="65535");t.equipIds[u]=m?Number(m.value):65535}t.equipNames=t.equipIds.map(l.getItemName),t.stats=l.equippedStats(n,t.equipIds),(o=c.characters)[e]||(o[e]={}),Object.assign(c.characters[e],{equipIds:t.equipIds.slice(),stats:{...t.stats}}),y(t),h(),x(e)},s("selCharacterState").onchange=n=>oe(e,n.target.value),s("selDrawerClass").onchange=n=>{const o=parseInt(n.target.value,10);t.classId=o,t.className=l.CLASS_NAMES[o]||`${AressText.m643ec7b83b} #${o}`,t.classLevels[o]===255&&(t.classLevels[o]=0),t.currentLevel=t.classLevels[o],ue(t),c.characters[e]||(c.characters[e]={}),c.characters[e].classId=o,c.characters[e].classLevels=t.classLevels.slice(),y(t),x(e),h()},a.querySelectorAll(".input-stat").forEach(n=>{n.oninput=o=>{const u=o.target.dataset.stat,p=Math.max(0,Math.min(l.STAT_LIMITS[u],parseInt(o.target.value,10)||0)),m=l.baseStats(t.stats,t.equipIds);m[u]=p,t.stats=l.equippedStats(m,t.equipIds),o.target.value=p,a.querySelector(`[data-stat-display="${u}"]`).textContent=p,c.characters[e]||(c.characters[e]={}),c.characters[e].stats||(c.characters[e].stats={}),c.characters[e].stats={...t.stats},y(t),O(t.calcStats),h()}}),s("btnMaxCharStats").onclick=()=>{J(t),x(e)},a.querySelectorAll(".equip-select").forEach(n=>{n.onchange=o=>{const u=parseInt(o.target.dataset.slot,10),p=parseInt(o.target.value,10);if(!l.canEquip(p,t.classId,u))return;const m=l.baseStats(t.stats,t.equipIds);t.equipIds[u]=p,t.stats=l.equippedStats(m,t.equipIds),t.equipNames[u]=l.getItemName(p),c.characters[e]||(c.characters[e]={}),c.characters[e].equipIds||(c.characters[e].equipIds=t.equipIds.slice()),c.characters[e].equipIds[u]=p,c.characters[e].stats={...t.stats},y(t),O(t.calcStats),a.querySelector(`[data-equip-icon="${u}"]`).innerHTML=R(p),h()}}),a.querySelectorAll(".input-class-lv").forEach(n=>{n.onchange=o=>{const u=parseInt(o.target.dataset.classIdx,10),p=o.target.value.trim(),m=p===""?255:Math.max(0,Math.min(25,parseInt(p,10)||0));t.classLevels[u]=m,t.classId===u&&m!==255&&(t.currentLevel=m),c.characters[e]||(c.characters[e]={}),c.characters[e].classLevels||(c.characters[e].classLevels=t.classLevels.slice()),c.characters[e].classLevels[u]=m,o.target.value=m===255?"":m,y(t),O(t.calcStats),h()}}),s("btnMaxCharClasses").onclick=()=>{U(t),x(e),h()}}function O(e){s("saveBattleStats")&&(s("saveBattleStats").innerHTML=z(e))}window.AressSaveEditorUI={init:Y,render:()=>{Y(),d&&K()},loadSampleSave:L}})();
