(function(){"use strict";const s=e=>document.getElementById(e),f=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),P=()=>typeof D>"u"?null:D,j=e=>`<i class="sprite-image portrait-sprite" role="img" aria-label="${f(e.name)}" style="--sprite-image:url(&quot;${AressSpritePath("portraits/FACE_SPRITE.webp")}&quot;);--sprite-size:1600% 1300%;--sprite-position:${e.id%16/15*100}% ${Math.floor(e.id/16)/12*100}%"></i>`,i=window.AressSaveCore,R=e=>i.ITEM_RULES[e]?`<span class="item-icon item-sprite" aria-hidden="true" style="background-position:${e%16/15*100}% ${Math.floor(e/16)/23*100}%"></span>`:'<span class="save-item-empty" aria-hidden="true">—</span>';function B(e){const t=i.getItemPower(e);return i.getItemName(e)+[["atk",AressText.m108be1223b],["def",AressText.m9fe4d2ec5f],["mag",AressText.m4a28906b71],["amag",AressText.mfec3ae56cb]].map(([a,l])=>t[a]?` [${l}+${t[a]}]`:"").join("")}function y(e){e.stats.MOV=i.movement(e.classId,e.classLevels),e.stats.REN=i.weaponRange(e.equipIds[0]),e.calcStats=i.calculateDerivedStats(e.stats,e.equipIds,e.classId,e.classLevels)}function J(e){const t=i.baseStats(e.stats,e.equipIds);i.STAT_KEYS.forEach(a=>{a!=="MOV"&&a!=="REN"&&(t[a]=i.STAT_LIMITS[a])}),e.stats=i.equippedStats(t,e.equipIds),d.characters[e.id]??={},d.characters[e.id].stats={...e.stats},y(e)}function U(e){e.classLevels=new Array(15).fill(25),e.currentLevel=25,d.characters[e.id]??={},d.characters[e.id].classLevels=e.classLevels.slice(),y(e)}function z(e){return'<dl class="battle-stats">'+[[AressText.m25d3b518a7,"HP","hp","txtHpTotal",65535,!0],[AressText.mcbd33bf106,"ATK","atk","txtAtkTotal",9999],[AressText.m0bdb68c0df,"MTK","mag","txtMagTotal",9999],[AressText.m30278366b4,"DEF","def","txtDefTotal",9999],[AressText.mef5c204d29,"MDF","ama","txtAmaTotal",9999],[AressText.mde2596ff85,"MOV","mov","txtMovTotal",5],[AressText.m5262a412ad,"REN","ren","txtRenTotal",5]].map(([a,l,p,r,n,c])=>{const u=p==="mov"||p==="ren"?`<span class="stat-pips ${p==="ren"?"stat-pips-range":""}" aria-hidden="true">${Array.from({length:5},(v,m)=>`<i class="${m<e[p]?"filled":""}"></i>`).join("")}</span>`:`<span class="stat-bar ${p==="hp"?"stat-bar-hp":""}" aria-hidden="true"><i style="width:${Math.min(100,e[p]/n*100)}%"></i></span>`;return`<div class="battle-stat ${c?"battle-stat-wide":""}"><dt>${a}<small class="stat-abbr">${l}</small></dt><dd id="${r}">${e[p].toLocaleString()}</dd>${u}</div>`}).join("")+"</dl>"}let H=null,g=null;const ee=AressSaveData.progressOptions;let o=null,_=null,V="",G="ARESS1.PRJ",A=1,E="party",I="",$=null,S="characters",M=!1,d={characters:{}};async function Y(){const e=s("savePanel");e&&(e.dataset.rendered||(ae(e),e.dataset.rendered="true"),H!==e&&(se(),H=e),o||await(g||L("assets/ARESS1.PRJ","ARESS1.PRJ")),T())}function L(e,t){return F(fetch(e).then(a=>{if(!a.ok)throw new Error(AressText.mbb15f3c77c+e);return a.arrayBuffer()}),t)}function F(e,t){const a=e.then(l=>{g===a&&te(l,t)}).catch(l=>{g===a&&alert(AressText.m5a7c8e3793+l.message)}).finally(()=>{g===a&&(g=null)});return g=a,a}function te(e,t){try{const a=new Uint8Array(e),l=i.parseSave(a);_=a,G=t||"ARESS1.PRJ",A=Number(/^ARESS([1-5])\.PRJ$/i.exec(G)?.[1]||1),d={characters:{}},o=l,V=l.title,q(),K()}catch(a){alert(AressText.m5a22ffffc3+a.message)}}function ae(e){e.innerHTML=`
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
              <select id="inputSaveProgress">${ee.map(t=>`<option value="${t.code}">${t.code} — ${f(t.label)}</option>`).join("")}</select>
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
        <select id="inventoryCategory" aria-label="${AressText.m6f1249bcea}"><option value="">${AressText.m5de8adf783}</option>${[...new Set(Object.values(i.ITEM_RULES).filter(t=>!t[1]).map(t=>t[4]))].map(t=>`<option>${f(t)}</option>`).join("")}</select>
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
    `}function se(){const e=s("saveFileInput");s("btnUploadSave").onclick=()=>e.click(),e.onchange=r=>{const n=r.target.files[0];n&&(F(n.arrayBuffer(),n.name),r.target.value="")},s("btnLoadSample1").onclick=()=>L("assets/ARESS1.PRJ","ARESS1.PRJ"),s("btnLoadSample0").onclick=()=>L("assets/ARESS0.PRJ","ARESS1.PRJ"),le(),s("savePanel").querySelectorAll("[data-save-edit]").forEach(r=>{r.onclick=()=>ie(r.dataset.saveEdit)});const t=s("saveDropzone");let a=0;const l=()=>{a=0,t.hidden=!0},p=r=>!s("savePanel").hidden&&[...r.dataTransfer?.types||[]].includes("Files");document.addEventListener("dragenter",r=>{p(r)&&(r.preventDefault(),a++,t.hidden=!1)}),document.addEventListener("dragover",r=>{p(r)&&(r.preventDefault(),r.dataTransfer.dropEffect="copy",t.hidden=!1)}),document.addEventListener("dragleave",r=>{p(r)&&(--a<=0||!r.relatedTarget)&&l()}),document.addEventListener("drop",r=>{if(!p(r))return;r.preventDefault(),l();const n=r.dataTransfer.files[0];n&&F(n.arrayBuffer(),n.name)}),document.addEventListener("dragend",l),document.addEventListener("keydown",r=>{r.key==="Escape"&&(l(),q())}),s("inputSaveSlot").onchange=r=>{A=[1,2,3,4,5].includes(Number(r.target.value))?Number(r.target.value):1},s("inputSaveTitle").oninput=s("inputSaveTitle").onchange=r=>{r.isComposing||(r.target.value=i.limitTitle(r.target.value),o&&r.target.value!==V?d.title=r.target.value:delete d.title,o&&(o.title=r.target.value))},s("inputSaveTitle").oncompositionend=()=>s("inputSaveTitle").dispatchEvent(new Event("input")),s("inputSaveMoney").oninput=s("inputSaveMoney").onchange=r=>{const n=r.target.valueAsNumber;!Number.isFinite(n)&&r.type==="input"||(d.money=Number.isFinite(n)?Math.max(0,Math.min(65535,Math.trunc(n))):0,r.target.value=d.money,o&&(o.money=d.money))},s("btnMaxMoney").onclick=()=>{s("inputSaveMoney").value=65535,s("inputSaveMoney").dispatchEvent(new Event("change"))},s("inputSaveDonation").oninput=s("inputSaveDonation").onchange=r=>{const n=r.target.valueAsNumber;!Number.isFinite(n)&&r.type==="input"||(d.donationCount=Number.isFinite(n)?Math.max(0,Math.min(99,Math.trunc(n))):0,r.target.value=d.donationCount,o&&(o.donationCount=d.donationCount))},s("inputSaveProgress").onchange=r=>{const n=parseInt(r.target.value,10);d.mainProgress=Math.max(0,Math.min(65535,isNaN(n)?0:n)),o&&(o.mainProgress=d.mainProgress)},s("btnDownloadSave").onclick=()=>{if(!o||!_){alert(AressText.mf627d15f7b);return}try{ne();const r=i.patchSave(_,d);i.downloadSave(r,`ARESS${[1,2,3,4,5].includes(A)?A:1}.PRJ`)}catch(r){alert(AressText.maf7aae76b5+r.message)}},document.querySelectorAll(".roster-tab").forEach(r=>{r.onclick=()=>{document.querySelectorAll(".roster-tab").forEach(n=>{n.classList.toggle("selected",n===r),n.setAttribute("aria-pressed",String(n===r))}),E=r.dataset.tab,h()}}),s("rosterSearch").oninput=r=>{I=r.target.value.trim().toLowerCase(),h()},s("btnMaxPartyStats").onclick=()=>{o&&confirm(AressText.m84e8afc41b)&&(o.characters.filter(r=>r.inParty).forEach(J),h(),$!=null&&x($))},s("btnMaxPartyClasses").onclick=()=>{o&&confirm(AressText.md5e168bba2)&&(o.characters.filter(r=>r.inParty).forEach(U),h(),$!=null&&x($))},s("saveDrawer").onclick=r=>{r.target===s("saveDrawer")&&q()}}function ne(){if(s("inputSaveTitle")&&s("inputSaveTitle").dispatchEvent(new Event("change")),s("inputSaveMoney")&&s("inputSaveMoney").dispatchEvent(new Event("change")),s("inputSaveDonation")&&s("inputSaveDonation").dispatchEvent(new Event("change")),s("inputSaveProgress")){const e=parseInt(s("inputSaveProgress").value,10),t=Math.max(0,Math.min(65535,isNaN(e)?0:e)),a=o.raw[23]|o.raw[24]<<8,l=o.raw[20]|o.raw[21]<<8;(t!==a||d.mainProgress!==void 0||t<=71&&l!==i.unlockedLocations(t))&&(d.mainProgress=t)}if(o){const e=re().map(a=>a.id),t=o.partyIds.slice(0,o.partySize);JSON.stringify(e)!==JSON.stringify(t)?d.partyIds=e:delete d.partyIds}}function K(){if(o){if(s("inputSaveSlot").value=A,s("inputSaveTitle").value=i.limitTitle(o.title||""),s("inputSaveMoney").value=o.money!=null?o.money:0,s("inputSaveDonation").value=Math.min(99,o.donationCount||0),s("inputSaveProgress")){const e=o.mainProgress??0;s("inputSaveProgress").querySelector(`option[value="${e}"]`)||s("inputSaveProgress").add(new Option(`${e} — ${AressText.m8f5abed680}`,e)),s("inputSaveProgress").value=e}Q(),h()}}function Q(){if(!o)return;const e=o.characters.filter(t=>t.inParty);s("tabPartyNum").textContent=e.length,s("tabNonPartyNum").textContent=o.characters.filter(t=>i.characterState(t)==="nonparty").length,s("tabDeadNum").textContent=o.characters.filter(t=>i.characterState(t)==="dead").length,T()}function re(){return o?[...new Set([...o.partyIds.slice(0,o.partySize),...o.characters.map(t=>t.id)])].map(t=>o.characters[t]).filter(t=>t?.inParty):[]}function ie(e){S=e==="inventory"?"inventory":"characters",q(),s("saveCharactersPane").hidden=S!=="characters",s("saveInventoryPane").hidden=S!=="inventory",s("saveCharacterFilters").hidden=S!=="characters",s("saveInventoryFilters").hidden=S!=="inventory",s("savePanel").querySelectorAll("[data-save-edit]").forEach(t=>{const a=t.dataset.saveEdit===S;t.classList.toggle("selected",a),t.setAttribute("aria-pressed",String(a))}),S==="inventory"&&T()}function W(){return{query:s("inventorySearch").value.trim().toLowerCase(),category:s("inventoryCategory").value}}function k(e,{query:t,category:a}){const l=i.ITEM_RULES[e];return(!t||(i.getItemName(e)+" "+(l?.[3]||"")).toLowerCase().includes(t))&&(!a||l?.[4]===a)}function w(){const e=new Map;for(const t of o.inventory)e.set(t.itemId,(e.get(t.itemId)||0)+1);return e}function T(e=!1){if(!(!o||S!=="inventory"||!s("saveInventoryList")||M)){M=!0;try{const t=w(),a=W(),l=[...t].filter(([n])=>k(n,a)).sort((n,c)=>n[0]-c[0]),p=i.INVENTORY_LIMIT-o.inventory.length,r=s("inventoryItem");if(r.dataset.query!==a.query||r.dataset.category!==a.category){const n=r.value,c=Object.keys(i.ITEM_RULES).map(Number).filter(u=>!i.ITEM_RULES[u][1]&&k(u,a));r.innerHTML=c.map(u=>`<option value="${u}">${f(B(u))}</option>`).join(""),n!==""&&c.includes(Number(n))&&(r.value=n),r.disabled=!c.length,r.dataset.query=a.query,r.dataset.category=a.category}if(s("inventoryAddCount").max=Math.max(1,p),s("inventoryAddCount").value=Math.max(1,Math.min(Math.max(1,p),Number(s("inventoryAddCount").value)||1)),s("btnAddInventory").disabled=!p||r.disabled,s("btnClearInventory").disabled=!l.some(([n])=>i.canRemoveInventoryItem(n)),e===!0){s("saveInventoryList").querySelectorAll("[data-inventory-quantity]").forEach(n=>{const c=Number(n.dataset.inventoryQuantity),u=t.get(c);n.value=u,n.min=n.readOnly?u:0,n.max=n.readOnly?u:u+p});return}s("saveInventoryList").innerHTML=l.length?l.map(([n,c])=>{const u=i.ITEM_RULES[n],v=i.canRemoveInventoryItem(n),m=u?.[4]||AressText.mb22a663aee,b=u?u[2]?`${u[2].toLocaleString()} G`:AressText.m456448b50c:AressText.m7d75a463ec,C=i.getItemName(n),Z=f(AressText.m1e67b468be.replace("{name}",()=>C)),ve=f(AressText.m9102c3f7bd.replace("{name}",()=>C));return`<article class="save-inventory-card" data-inventory-id="${n}">
        <button class="save-inventory-remove" data-inventory-clear="${n}" aria-label="${Z}" title="${Z}" ${v?"":"disabled"}>×</button>
        <div class="save-inventory-card-heading">${u?R(n):'<span class="save-item-empty">—</span>'}<h3>${u&&!u[1]?`<button class="save-inventory-name" data-jump-item="${n}">${f(C)}</button>`:f(C)}</h3></div>
        <div class="save-inventory-card-meta"><div class="save-inventory-labels"><span>${f(m)}</span><span>${b}</span></div>
          <input type="number" data-inventory-quantity="${n}" aria-label="${ve}" min="${v?0:c}" max="${v?c+p:c}" value="${c}" ${v?"":"readonly"}></div>
      </article>`}).join(""):AressText.m6b4c186b5e}finally{M=!1}}}function X(e,t){d.inventory||=[];const a=d.inventory.find(l=>l.slot===e);a?a.itemId=t:d.inventory.push({slot:e,itemId:t})}function N(e,t,a=!0){if(!o)return;const l=o.inventory,p=l.filter(v=>v.itemId===e).length,r=!!i.ITEM_RULES[e]&&!i.ITEM_RULES[e][1],n=i.canRemoveInventoryItem(e)?0:p,c=r?p+i.INVENTORY_LIMIT-l.length:p,u=Math.max(n,Math.min(c,Math.trunc(Number(t)||0)));if(u>p){const v=new Set(l.map(b=>b.slot));let m=u-p;for(let b=0;m&&b<i.INVENTORY_LIMIT;b++)v.has(b)||(l.push({slot:b,itemId:e,name:i.getItemName(e)}),X(b,e),m--)}else if(u<p){let v=p-u;for(let m=l.length-1;v&&m>=0;m--)l[m].itemId===e&&(X(l[m].slot,65535),l.splice(m,1),v--)}a&&T()}function le(){for(const e of["inventorySearch","inventoryCategory"])s(e).addEventListener(e==="inventorySearch"?"input":"change",T);s("btnResetInventoryFilters").onclick=()=>{s("inventorySearch").value="",s("inventoryCategory").value="",T()},s("btnAddInventory").onclick=()=>{const e=Number(s("inventoryItem").value);if(s("btnAddInventory").disabled||!o)return;const t=w().get(e)||0,a=Math.max(1,Math.trunc(Number(s("inventoryAddCount").value)||1));N(e,t+a)},s("saveInventoryList").onclick=e=>{const t=e.target.closest("button");if(!t||t.disabled)return;const a=t.closest("[data-inventory-id]"),l=Number(a.dataset.inventoryId);t.hasAttribute("data-inventory-clear")&&N(l,0)},s("saveInventoryList").onchange=e=>{if(M)return;const t=e.target.closest("[data-inventory-quantity]");if(!t)return;const a=Number(t.dataset.inventoryQuantity);N(a,t.value,!1),T((w().get(a)||0)>0)},s("btnClearInventory").onclick=()=>{if(!o)return;const e=W(),t=[...w()].filter(([l])=>k(l,e)&&i.canRemoveInventoryItem(l)),a=t.reduce((l,[,p])=>l+p,0);if(!(!a||!confirm(AressText.mc92d0aaa6a.replace("{count}",a)))){for(const[l]of t)N(l,0,!1);T()}}}function ce(e,t){const a=o.characters[e];e===0||!a||(a.statusByte=t==="dead"?a.statusByte|128:a.statusByte&127,d.characters[e]||(d.characters[e]={}),d.characters[e].statusByte=a.statusByte,oe(e,t==="party"))}function oe(e,t){const a=o?.characters[e];!a||e===0&&!t||(a.inParty=t,Q(),h(),$!=null&&x($))}function h(){const e=s("saveCharGrid");if(!e||!o)return;let t=o.characters.slice();if(E==="party"?t=t.filter(a=>a.inParty):E==="nonparty"?t=t.filter(a=>i.characterState(a)==="nonparty"):E==="dead"&&(t=t.filter(a=>i.characterState(a)==="dead")),I&&(t=t.filter(a=>a.name.toLowerCase().includes(I)||a.shortName.toLowerCase().includes(I)||a.className.toLowerCase().includes(I))),!t.length){e.innerHTML=AressText.ma48de35861;return}e.innerHTML=t.map(a=>{const l=a.calcStats;return`
        <article class="save-char-card ${a.inParty?"in-party":""}" data-char-id="${a.id}" tabindex="0" role="button" aria-label="${f(AressText.mc4aa14fea6.replace("{name}",()=>a.name))}">
          <div class="card-top">
            <div class="card-portrait-wrap">
              ${j(a)}
            </div>
            <div class="card-title-wrap">
              <h3 class="card-char-name">${f(a.name)}${i.characterState(a)==="dead"?AressText.md210cd6a32:""}</h3>
              <div class="card-char-meta">
                <span>Lv.${a.currentLevel}</span>
                <span>${f(a.className)}</span>

              </div>
            </div>
          </div>

          <div class="card-stat-bars">
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m25d3b518a7}</span>
              <span class="card-stat-val">${l.hp.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.mcbd33bf106}</span>
              <span class="card-stat-val">${l.atk.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m30278366b4}</span>
              <span class="card-stat-val">${l.def.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m0bdb68c0df}</span>
              <span class="card-stat-val">${l.mag.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.mef5c204d29}</span>
              <span class="card-stat-val">${l.ama.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">${AressText.m769647fa36}</span>
              <span class="card-stat-val">${l.mov}</span>
            </div>
          </div>
        </article>
      `}).join(""),e.querySelectorAll(".save-char-card").forEach(a=>{a.onkeydown=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),a.click())},a.onclick=()=>{const l=Number(a.dataset.charId);de(l)}})}function de(e){$=e,x(e),s("saveDrawer").hidden=!1,s("btnCloseDrawer").focus()}function q(){$=null,s("saveDrawer")&&(s("saveDrawer").hidden=!0),h()}function ue(e){const t=i.baseStats(e.stats,e.equipIds),a=e.equipIds.map((l,p)=>i.canEquip(l,e.classId,p)?l:65535);a.every((l,p)=>l===e.equipIds[p])||(e.equipIds=a,e.equipNames=a.map(i.getItemName),e.stats=i.equippedStats(t,a),d.characters[e.id]||(d.characters[e.id]={}),Object.assign(d.characters[e.id],{equipIds:a.slice(),stats:{...e.stats}}),y(e))}function x(e){const t=o.characters[e];if(!t)return;const a=s("saveDrawerPanel"),l=t.calcStats,p=i.CLASS_NAMES.map((n,c)=>`<option value="${c}" ${t.classId===c?"selected":""}>${n}</option>`).join("");function r(n,c){let u=c===65535,v=`<option value="65535" ${c===65535?"selected":""}>（${AressText.m527c6244d3}）</option>`;return P()&&P().item_names&&P().item_names.forEach((m,b)=>{i.canEquip(b,t.classId,n)&&!i.ITEM_RULES[b]?.[1]&&(c===b&&(u=!0),v+=`<option value="${b}" ${c===b?"selected":""}>${f(B(b))}</option>`)}),u||(v+=`<option value="${c}" selected disabled>${AressText.m94eeb315e0} · ${f(i.getItemName(c))}</option>`),`<div class="save-equip-control"><span data-equip-icon="${n}">${R(c)}</span><select class="equip-select" data-slot="${n}" aria-label="${AressText.mf156ccd78f}">${v}</select></div>`}a.innerHTML=`
      <div class="drawer-header profile-heading character-profile-heading">
        <div class="drawer-char-header">
          <div class="drawer-portrait">${j(t)}</div>
          <div class="drawer-char-info">
            <div class="save-name-row"><h2>${f(t.name)}</h2><select id="selCharacterState" aria-label="${AressText.m3be4a077e9}" ${t.id===0?"disabled":""}>${[["party",AressText.m4ac953404a],["dead",AressText.m82d3130fa5],["nonparty",AressText.m71a1f1c82c]].map(([n,c])=>`<option value="${n}" ${i.characterState(t)===n?"selected":""}>${c}</option>`).join("")}</select></div>
            ${t.shiftedOriginal?`<p>${AressText.mf52c68fbb4}</p>`:""}
            <dl class="character-identity">
              <div><dt>${AressText.m50b5b1d2ab}</dt><dd>${f(t.fullName||t.name)}</dd></div>
              <div><dt>${AressText.m5f276e7a9b}</dt><dd>${t.sex}</dd></div>
              <div><dt>${AressText.mb13977d1ca}</dt><dd>${t.age}</dd></div>

              <div><dt>${AressText.m20136656da}</dt><dd data-save-race>${f(t.raceName)}</dd></div>
              <div><dt>${AressText.m643ec7b83b}</dt><dd><select id="selDrawerClass">${p}</select></dd></div>
            </dl>
          </div>
        </div>
        <button id="btnCloseDrawer" class="drawer-close" aria-label="${AressText.mc7fdddf79e}">×</button>
      </div>
      <div id="saveBattleStats">${z(l)}</div>
      <section class="formula-section-card character-attributes">
        <h3><span>${AressText.me88a4ac951}</span><button id="btnMaxCharStats" class="btn-subtle">${AressText.m8e71901ec7}</button></h3>
        <div class="stats-edit-grid">
          ${i.STAT_KEYS.filter(n=>!["MOV","REN"].includes(n)).map(n=>{const c=i.baseStats(t.stats,t.equipIds)[n];return`<div class="stat-edit-box"><label for="saveStat-${n}">${i.STAT_NAMES[n]}</label><div class="stat-edit-value"><span data-stat-display="${n}">${c}</span><input id="saveStat-${n}" type="number" class="input-stat" data-stat="${n}" aria-label="${i.STAT_NAMES[n]}" min="0" max="${i.STAT_LIMITS[n]}" value="${c}"></div></div>`}).join("")}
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
          ${i.CLASS_NAMES.map((n,c)=>{const u=t.classLevels[c],v=u!==255;return`
              <div class="class-level-item ${v?"unlocked":""}">
                <span>${n}</span>
                <div class="class-level-inputs">
                  <label style="font-size:16px;color:var(--muted);">Lv</label>
                  <input type="number" class="input-class-lv" data-class-idx="${c}" min="0" max="25" value="${v?u:""}" placeholder="${AressText.m5a85554cd7}">
                </div>
              </div>
            `}).join("")}
        </div>
      </section>
    `,s("btnCloseDrawer").onclick=q,s("btnStrongestEquipment").onclick=()=>{const n=i.baseStats(t.stats,t.equipIds);for(let c=0;c<3;c++){const v=[...a.querySelector(`.equip-select[data-slot="${c}"]`).options].find(m=>!m.disabled&&m.value!=="65535");t.equipIds[c]=v?Number(v.value):65535}t.equipNames=t.equipIds.map(i.getItemName),t.stats=i.equippedStats(n,t.equipIds),d.characters[e]||={},Object.assign(d.characters[e],{equipIds:t.equipIds.slice(),stats:{...t.stats}}),y(t),h(),x(e)},s("selCharacterState").onchange=n=>ce(e,n.target.value),s("selDrawerClass").onchange=n=>{const c=parseInt(n.target.value,10);t.classId=c,t.className=i.CLASS_NAMES[c]||`${AressText.m643ec7b83b} #${c}`,t.classLevels[c]===255&&(t.classLevels[c]=0),t.currentLevel=t.classLevels[c],ue(t),d.characters[e]||(d.characters[e]={}),d.characters[e].classId=c,d.characters[e].classLevels=t.classLevels.slice(),y(t),x(e),h()},a.querySelectorAll(".input-stat").forEach(n=>{n.oninput=c=>{const u=c.target.dataset.stat,v=Math.max(0,Math.min(i.STAT_LIMITS[u],parseInt(c.target.value,10)||0)),m=i.baseStats(t.stats,t.equipIds);m[u]=v,t.stats=i.equippedStats(m,t.equipIds),c.target.value=v,a.querySelector(`[data-stat-display="${u}"]`).textContent=v,d.characters[e]||(d.characters[e]={}),d.characters[e].stats||(d.characters[e].stats={}),d.characters[e].stats={...t.stats},y(t),O(t.calcStats),h()}}),s("btnMaxCharStats").onclick=()=>{J(t),x(e)},a.querySelectorAll(".equip-select").forEach(n=>{n.onchange=c=>{const u=parseInt(c.target.dataset.slot,10),v=parseInt(c.target.value,10);if(!i.canEquip(v,t.classId,u))return;const m=i.baseStats(t.stats,t.equipIds);t.equipIds[u]=v,t.stats=i.equippedStats(m,t.equipIds),t.equipNames[u]=i.getItemName(v),d.characters[e]||(d.characters[e]={}),d.characters[e].equipIds||(d.characters[e].equipIds=t.equipIds.slice()),d.characters[e].equipIds[u]=v,d.characters[e].stats={...t.stats},y(t),O(t.calcStats),a.querySelector(`[data-equip-icon="${u}"]`).innerHTML=R(v),h()}}),a.querySelectorAll(".input-class-lv").forEach(n=>{n.onchange=c=>{const u=parseInt(c.target.dataset.classIdx,10),v=c.target.value.trim(),m=v===""?255:Math.max(0,Math.min(25,parseInt(v,10)||0));t.classLevels[u]=m,t.classId===u&&m!==255&&(t.currentLevel=m),d.characters[e]||(d.characters[e]={}),d.characters[e].classLevels||(d.characters[e].classLevels=t.classLevels.slice()),d.characters[e].classLevels[u]=m,c.target.value=m===255?"":m,y(t),O(t.calcStats),h()}}),s("btnMaxCharClasses").onclick=()=>{U(t),x(e),h()}}function O(e){s("saveBattleStats")&&(s("saveBattleStats").innerHTML=z(e))}window.AressSaveEditorUI={init:Y,render:()=>{Y(),o&&K()},loadSampleSave:L}})();
