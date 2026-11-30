(function(){"use strict";const n=t=>document.getElementById(t),m=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),P=()=>typeof D>"u"?null:D,j=t=>`<i class="sprite-image portrait-sprite" role="img" aria-label="${m(t.name)}" style="--sprite-image:url(&quot;../../assets/portraits/FACE_SPRITE.webp&quot;);--sprite-size:1600% 1300%;--sprite-position:${t.id%16/15*100}% ${Math.floor(t.id/16)/12*100}%"></i>`,l=window.AressSaveCore,x=t=>t===65535?'<span class="save-item-empty" aria-hidden="true">—</span>':`<span class="item-icon item-sprite" aria-hidden="true" style="background-position:${t%16/15*100}% ${Math.floor(t/16)/23*100}%"></span>`;function k(t){const e=l.getItemPower(t);return l.getItemName(t)+[["atk","攻"],["def","防"],["mag","魔"],["amag","抗"]].map(([a,c])=>e[a]?` [${c}+${e[a]}]`:"").join("")}function y(t){t.stats.MOV=l.movement(t.classId,t.classLevels),t.stats.REN=l.weaponRange(t.equipIds[0]),t.calcStats=l.calculateDerivedStats(t.stats,t.equipIds,t.classId,t.classLevels)}function J(t){return'<dl class="battle-stats">'+[["生命力","HP","hp","txtHpTotal",65535,!0],["攻撃力","ATK","atk","txtAtkTotal",9999],["魔力","MTK","mag","txtMagTotal",9999],["防御力","DEF","def","txtDefTotal",9999],["魔法防御力","MDF","ama","txtAmaTotal",9999],["移動","MOV","mov","txtMovTotal",5],["射程","REN","ren","txtRenTotal",5]].map(([a,c,p,s,i,r])=>{const u=p==="mov"||p==="ren"?`<span class="stat-pips ${p==="ren"?"stat-pips-range":""}" aria-hidden="true">${Array.from({length:5},(v,b)=>`<i class="${b<t[p]?"filled":""}"></i>`).join("")}</span>`:`<span class="stat-bar ${p==="hp"?"stat-bar-hp":""}" aria-hidden="true"><i style="width:${Math.min(100,t[p]/i*100)}%"></i></span>`;return`<div class="battle-stat ${r?"battle-stat-wide":""}"><dt>${a}<small class="stat-abbr">${c}</small></dt><dd id="${s}">${t[p].toLocaleString()}</dd>${u}</div>`}).join("")+"</dl>"}let B=null,L=null;const Q=[{code:0,label:"オークの森"},{code:1,label:"山賊の谷"},{code:2,label:"谷間"},{code:3,label:"ネオリア村 · 初訪"},{code:4,label:"ミネバの町"},{code:5,label:"ネオリア村 · 2回目の訪問"},{code:6,label:"盗賊の砦"},{code:7,label:"ネオリア村 · 3回目の訪問"},{code:8,label:"神殿"},{code:9,label:"古戦場"},{code:10,label:"ニカムス村 · 初訪"},{code:11,label:"岩場"},{code:12,label:"砂丘"},{code:13,label:"砂漠の街道"},{code:14,label:"赤色砂漠"},{code:15,label:"ガスニル城"},{code:16,label:"ニカムス村 · 2回目の訪問"},{code:17,label:"砂漠"},{code:18,label:"トルーソー郊外 · 初訪"},{code:19,label:"オムニア村"},{code:20,label:"グールの森"},{code:21,label:"ローファ村"},{code:22,label:"ニスバル山"},{code:23,label:"トルーソー郊外 · 2回目の訪問"},{code:24,label:"トルーソー城"},{code:25,label:"ダキレウス国境 · 初訪"},{code:26,label:"ニカオの港町"},{code:27,label:"ロプロア港"},{code:28,label:"アムスの館"},{code:29,label:"ロプロア島火口"},{code:30,label:"火山の洞窟"},{code:31,label:"ダキレウス国境 · 2回目の訪問"},{code:32,label:"南端の砦"},{code:33,label:"ヌール川"},{code:34,label:"平原"},{code:35,label:"ダウレス村"},{code:36,label:"ダキレウス城門"},{code:37,label:"ダキレウス城"},{code:38,label:"黄金の山"},{code:39,label:"ゴンドア村"},{code:40,label:"ニカール砦"},{code:41,label:"沼地"},{code:42,label:"チェニスの町"},{code:43,label:"カトア神殿"},{code:44,label:"ゴブリンの巣"},{code:45,label:"ゾルゾの町"},{code:46,label:"ゾルゾ砦"},{code:47,label:"ウカナジア城 · 初訪"},{code:48,label:"トルア橋 · 初訪"},{code:49,label:"ウカナジア城 · 2回目の訪問"},{code:50,label:"山小屋"},{code:51,label:"トルア橋 · 2回目の訪問"},{code:52,label:"バクストン砦"},{code:53,label:"ドルア山"},{code:54,label:"ヴェスパ国境"},{code:55,label:"ラーナの町"},{code:56,label:"ラチェスタ湖"},{code:57,label:"森の入り口"},{code:58,label:"ヴェスパの森 · 初訪"},{code:59,label:"ヴェスパ峠"},{code:60,label:"ニアス地下神殿"},{code:61,label:"水竜の館"},{code:62,label:"伝説の街 · 初訪"},{code:63,label:"古代の洞窟"},{code:64,label:"伝説の街 · 2回目の訪問"},{code:65,label:"ヴェスパの森 · 2回目の訪問"},{code:66,label:"ヴェスパニア城 · 進入"},{code:67,label:"ヴェスパニア城 · 戦闘1"},{code:68,label:"ヴェスパニア城 · 戦闘2"},{code:69,label:"ヴェスパニア城 · 戦闘3"},{code:70,label:"ヴェスパニア城 · 戦闘4"},{code:71,label:"メインストーリー終了"}];let d=null,R=null,U="",H="ARESS1.PRJ",I=1,w="party",q="",S=null,g="characters",N=!1,o={characters:{}};async function z(){const t=n("savePanel");t&&(t.dataset.rendered||(W(t),t.dataset.rendered="true"),B!==t&&(X(),B=t),d||(L||(L=T("assets/ARESS1.PRJ","ARESS1.PRJ")),await L,L=null),$())}async function T(t,e){try{const a=await fetch(t);if(!a.ok)throw new Error("読み込めませんでした "+t);const c=await a.arrayBuffer();_(c,e)}catch(a){alert("セーブデータを読み込めませんでした："+a.message)}}function _(t,e){try{const a=new Uint8Array(t),c=l.parseSave(a);R=a,H=e||"ARESS1.PRJ",I=Number(/^ARESS([1-5])\.PRJ$/i.exec(H)?.[1]||1),o={characters:{}},d=c,U=c.title,M(),V()}catch(a){alert("セーブデータを解析できませんでした："+a.message)}}function W(t){t.innerHTML=`
      <div class="save-header-row section-heading">
          <div class="save-title-box">
            <h1>セーブデータ編集</h1>
          </div>
          <div class="save-action-group">
            <input type="file" id="saveFileInput" accept=".PRJ,.prj" hidden>
            <button id="btnUploadSave" class="btn-subtle" title="パソコンの ARESS*.PRJ ファイルを読み込む">.PRJ ファイルを選択</button>
            <button id="btnLoadSample1" class="btn-subtle" title="サンプルを読み込む（ランフル村）">サンプルを読み込む</button>
            <button id="btnLoadSample0" class="btn-subtle" title="ゲーム開始時のセーブデータを読み込む">初期データを読み込む</button>
            <button id="btnDownloadSave" class="btn-gold" title="指定したスロット名でダウンロード">セーブデータをダウンロード (.PRJ)</button>
          </div>
        </div>

      <div class="save-top-card">
        <!-- セーブデータの概要 -->
        <div class="save-meta-grid">
          <div class="meta-field">
            <label for="inputSaveSlot">セーブスロット</label>
            <div class="meta-input-group"><select id="inputSaveSlot">${[1,2,3,4,5].map(e=>`<option value="${e}">${e} 番</option>`).join("")}</select></div>
          </div>
          <div class="meta-field">
            <label>セーブデータ名</label>
            <div class="meta-input-group">
              <input type="text" id="inputSaveTitle" maxlength="18" placeholder="セーブデータ名を入力">
            </div>
          </div>

          <div class="meta-field">
            <div class="save-money-heading"><label>所持金</label><button id="btnMaxMoney" class="btn-subtle" title="所持金を上限に設定 65535G">上限まで</button></div>
            <div class="meta-input-group"><input type="number" id="inputSaveMoney" min="0" max="65535" placeholder="0"></div>
          </div>

          <div class="meta-field">
            <label>神殿への寄付回数</label>
            <div class="meta-input-group">
              <input type="number" id="inputSaveDonation" min="0" max="99" placeholder="0">
            </div>
          </div>

          <div class="meta-field meta-progress">
            <label>メインストーリーの進行度</label>
            <div class="meta-input-group">
              <select id="inputSaveProgress">${Q.map(e=>`<option value="${e.code}">${e.code} — ${m(e.label)}</option>`).join("")}</select>
            </div>

          </div>
        </div>


      </div>

      <div class="save-edit-toolbar">
      <nav class="save-edit-tabs btn-group" aria-label="編集項目を切り替える">
        <button data-save-edit="characters" class="selected" aria-pressed="true" aria-controls="saveCharactersPane">キャラクター</button>
        <button data-save-edit="inventory" aria-pressed="false" aria-controls="saveInventoryPane">アイテム</button>
      </nav>
      <div id="saveCharacterFilters" class="save-character-toolbar">
        <div class="roster-tabs btn-group" role="group" aria-label="キャラクターの状態を絞り込む">
          <button class="roster-tab selected" data-tab="party" aria-pressed="true">加入済み (<span id="tabPartyNum">0</span>)</button>
          <button class="roster-tab" data-tab="dead" aria-pressed="false">死亡 (<span id="tabDeadNum">0</span>)</button>
          <button class="roster-tab" data-tab="nonparty" aria-pressed="false">未加入 (<span id="tabNonPartyNum">0</span>)</button>
          <button class="roster-tab" data-tab="all" aria-pressed="false">すべてのキャラクター (64)</button>
        </div>
        <input type="search" id="rosterSearch" class="roster-search" placeholder="キャラクターを検索 / 職業">
      </div>
      <div id="saveInventoryFilters" class="save-inventory-toolbar" hidden>
        <input id="inventorySearch" type="search" placeholder="アイテムを検索" aria-label="アイテム名や説明で検索">
        <select id="inventoryCategory" aria-label="アイテムのカテゴリで絞り込む"><option value="">すべてのカテゴリ</option>${[...new Set(Object.values(l.ITEM_RULES).filter(e=>!e[1]).map(e=>e[4]))].map(e=>`<option>${m(e)}</option>`).join("")}</select>
        <button id="btnResetInventoryFilters">絞り込みを解除</button>
        <button id="btnClearInventory">絞り込んだアイテムを削除</button>
      </div>
      </div>
      <section id="saveCharactersPane" aria-label="キャラクターを編集">
      <!-- キャラクターの絞り込みと一括操作 -->
      <div class="save-roster-toolbar">
        <div class="roster-quick-tools">
          <button id="btnMaxPartyStats" class="btn-subtle" title="パーティー全員の基礎能力を上限に設定">全員の能力を最大にする</button>
          <button id="btnMaxPartyClasses" class="btn-subtle" title="パーティー全員の職業を解放し、レベルを上げる 25 レベル">全員・全職業を最大レベルにする</button>
        </div>
      </div>

      <!-- キャラクターカード一覧 -->
      <div id="saveCharGrid" class="save-char-grid"></div>
      </section>

      <section id="saveInventoryPane" aria-label="所持アイテムを編集" hidden>
        <div class="save-inventory-add">
          <select id="inventoryItem" aria-label="追加するアイテムを選択"></select>
          <input id="inventoryAddCount" type="number" min="1" max="720" value="1" aria-label="追加する個数">
          <button id="btnAddInventory">＋ 追加</button>
        </div>
        <div id="saveInventoryList" class="save-inventory-list"></div>
      </section>

      <!-- キャラクター詳細パネル -->
      <div id="saveDropzone" class="save-drop-overlay" hidden><div><strong>ドロップして読み込む</strong><p>ARESS*.PRJ ファイルをこの画面にドラッグ</p></div></div>
      <div id="saveDrawer" class="save-drawer-scrim" hidden>
        <div id="saveDrawerPanel" class="save-drawer-panel" role="dialog" aria-modal="true" aria-label="キャラクターを編集"></div>
      </div>
    `}function X(){const t=n("saveFileInput");n("btnUploadSave").onclick=()=>t.click(),t.onchange=s=>{const i=s.target.files[0];if(!i)return;const r=new FileReader;r.onload=u=>_(u.target.result,i.name),r.onerror=()=>alert("セーブデータを読み込めませんでした。"),r.readAsArrayBuffer(i),s.target.value=""},n("btnLoadSample1").onclick=()=>T("assets/ARESS1.PRJ","ARESS1.PRJ"),n("btnLoadSample0").onclick=()=>T("assets/ARESS0.PRJ","ARESS1.PRJ"),ae(),n("savePanel").querySelectorAll("[data-save-edit]").forEach(s=>{s.onclick=()=>te(s.dataset.saveEdit)});const e=n("saveDropzone");let a=0;const c=()=>{a=0,e.hidden=!0},p=s=>!n("savePanel").hidden&&[...s.dataTransfer?.types||[]].includes("Files");document.addEventListener("dragenter",s=>{p(s)&&(s.preventDefault(),a++,e.hidden=!1)}),document.addEventListener("dragover",s=>{p(s)&&(s.preventDefault(),s.dataTransfer.dropEffect="copy",e.hidden=!1)}),document.addEventListener("dragleave",s=>{p(s)&&(--a<=0||!s.relatedTarget)&&c()}),document.addEventListener("drop",async s=>{if(!p(s))return;s.preventDefault(),c();const i=s.dataTransfer.files[0];i&&_(await i.arrayBuffer(),i.name)}),document.addEventListener("dragend",c),document.addEventListener("keydown",s=>{s.key==="Escape"&&(c(),M())}),n("inputSaveSlot").onchange=s=>{I=[1,2,3,4,5].includes(Number(s.target.value))?Number(s.target.value):1},n("inputSaveTitle").oninput=n("inputSaveTitle").onchange=s=>{s.isComposing||(s.target.value=l.limitTitle(s.target.value),d&&s.target.value!==U?o.title=s.target.value:delete o.title,d&&(d.title=s.target.value))},n("inputSaveTitle").oncompositionend=()=>n("inputSaveTitle").dispatchEvent(new Event("input")),n("inputSaveMoney").oninput=n("inputSaveMoney").onchange=s=>{const i=s.target.valueAsNumber;!Number.isFinite(i)&&s.type==="input"||(o.money=Number.isFinite(i)?Math.max(0,Math.min(65535,Math.trunc(i))):0,s.target.value=o.money,d&&(d.money=o.money))},n("btnMaxMoney").onclick=()=>{n("inputSaveMoney").value=65535,n("inputSaveMoney").dispatchEvent(new Event("change"))},n("inputSaveDonation").oninput=n("inputSaveDonation").onchange=s=>{const i=s.target.valueAsNumber;!Number.isFinite(i)&&s.type==="input"||(o.donationCount=Number.isFinite(i)?Math.max(0,Math.min(99,Math.trunc(i))):0,s.target.value=o.donationCount,d&&(d.donationCount=o.donationCount))},n("inputSaveProgress").onchange=s=>{const i=parseInt(s.target.value,10);o.mainProgress=Math.max(0,Math.min(65535,isNaN(i)?0:i)),d&&(d.mainProgress=o.mainProgress)},n("btnDownloadSave").onclick=()=>{if(!d||!R){alert("先にセーブデータを読み込んでください！");return}try{Z();const s=l.patchSave(R,o);l.downloadSave(s,`ARESS${[1,2,3,4,5].includes(I)?I:1}.PRJ`)}catch(s){alert("セーブデータをダウンロードできませんでした："+s.message)}},document.querySelectorAll(".roster-tab").forEach(s=>{s.onclick=()=>{document.querySelectorAll(".roster-tab").forEach(i=>{i.classList.toggle("selected",i===s),i.setAttribute("aria-pressed",String(i===s))}),w=s.dataset.tab,h()}}),n("rosterSearch").oninput=s=>{q=s.target.value.trim().toLowerCase(),h()},n("btnMaxPartyStats").onclick=()=>{d&&confirm("パーティー全員の基礎能力を上限まで上げますか？")&&(d.characters.forEach(s=>{if(s.inParty){o.characters[s.id]||(o.characters[s.id]={}),o.characters[s.id].stats||(o.characters[s.id].stats={});const i=l.baseStats(s.stats,s.equipIds);l.STAT_KEYS.forEach(r=>{r!=="MOV"&&r!=="REN"&&(i[r]=l.STAT_LIMITS[r])}),s.stats=l.equippedStats(i,s.equipIds),o.characters[s.id].stats={...s.stats},y(s)}}),h(),S!=null&&E(S))},n("btnMaxPartyClasses").onclick=()=>{d&&confirm("パーティー全員の 15 職業をすべて解放してレベル 25 にしますか？")&&(d.characters.forEach(s=>{s.inParty&&(o.characters[s.id]||(o.characters[s.id]={}),s.classLevels=new Array(15).fill(25),s.currentLevel=25,o.characters[s.id].classLevels=s.classLevels.slice(),y(s))}),h(),S!=null&&E(S))},n("saveDrawer").onclick=s=>{s.target===n("saveDrawer")&&M()}}function Z(){if(n("inputSaveTitle")&&n("inputSaveTitle").dispatchEvent(new Event("change")),n("inputSaveMoney")&&n("inputSaveMoney").dispatchEvent(new Event("change")),n("inputSaveDonation")&&n("inputSaveDonation").dispatchEvent(new Event("change")),n("inputSaveProgress")){const t=parseInt(n("inputSaveProgress").value,10),e=Math.max(0,Math.min(65535,isNaN(t)?0:t)),a=d.raw[23]|d.raw[24]<<8,c=d.raw[20]|d.raw[21]<<8;(e!==a||o.mainProgress!==void 0||e<=71&&c!==l.unlockedLocations(e))&&(o.mainProgress=e)}if(d){const t=ee().map(a=>a.id),e=d.partyIds.slice(0,d.partySize);JSON.stringify(t)!==JSON.stringify(e)?o.partyIds=t:delete o.partyIds}}function V(){if(d){if(n("inputSaveSlot").value=I,n("inputSaveTitle").value=l.limitTitle(d.title||""),n("inputSaveMoney").value=d.money!=null?d.money:0,n("inputSaveDonation").value=Math.min(99,d.donationCount||0),n("inputSaveProgress")){const t=d.mainProgress??0;n("inputSaveProgress").querySelector(`option[value="${t}"]`)||n("inputSaveProgress").add(new Option(`${t} — セーブ時の進行度（一覧にない値）`,t)),n("inputSaveProgress").value=t}d.characters.forEach(K),G(),h()}}function G(){if(!d)return;const t=d.characters.filter(e=>e.inParty);n("tabPartyNum").textContent=t.length,n("tabNonPartyNum").textContent=d.characters.filter(e=>l.characterState(e)==="nonparty").length,n("tabDeadNum").textContent=d.characters.filter(e=>l.characterState(e)==="dead").length,$()}function ee(){return d?[...new Set([...d.partyIds.slice(0,d.partySize),...d.characters.map(e=>e.id)])].map(e=>d.characters[e]).filter(e=>e?.inParty):[]}function te(t){g=t==="inventory"?"inventory":"characters",M(),n("saveCharactersPane").hidden=g!=="characters",n("saveInventoryPane").hidden=g!=="inventory",n("saveCharacterFilters").hidden=g!=="characters",n("saveInventoryFilters").hidden=g!=="inventory",n("savePanel").querySelectorAll("[data-save-edit]").forEach(e=>{const a=e.dataset.saveEdit===g;e.classList.toggle("selected",a),e.setAttribute("aria-pressed",String(a))}),g==="inventory"&&$()}function F(t){const e=l.ITEM_RULES[t],a=n("inventorySearch").value.trim().toLowerCase(),c=n("inventoryCategory").value;return(!a||(l.getItemName(t)+" "+(e?.[3]||"")).toLowerCase().includes(a))&&(!c||e?.[4]===c)}function A(){const t=new Map;for(const e of d.inventory)t.set(e.itemId,(t.get(e.itemId)||0)+1);return t}function $(t=!1){if(!(!d||g!=="inventory"||!n("saveInventoryList")||N)){N=!0;try{const e=A(),a=[...e].filter(([r])=>F(r)).sort((r,u)=>r[0]-u[0]),c=l.INVENTORY_LIMIT-d.inventory.length,p=n("inventoryItem"),s=p.value,i=Object.keys(l.ITEM_RULES).map(Number).filter(r=>!l.ITEM_RULES[r][1]&&F(r));if(p.innerHTML=i.map(r=>`<option value="${r}">${m(k(r))}</option>`).join(""),s!==""&&i.includes(Number(s))&&(p.value=s),p.disabled=!i.length,n("inventoryAddCount").max=Math.max(1,c),n("inventoryAddCount").value=Math.max(1,Math.min(Math.max(1,c),Number(n("inventoryAddCount").value)||1)),n("btnAddInventory").disabled=!c||!i.length,n("btnClearInventory").disabled=!a.some(([r])=>l.canRemoveInventoryItem(r)),t===!0){n("saveInventoryList").querySelectorAll("[data-inventory-quantity]").forEach(r=>{const u=Number(r.dataset.inventoryQuantity),v=e.get(u);r.value=v,r.min=l.canRemoveInventoryItem(u)?0:v,r.max=v+c});return}n("saveInventoryList").innerHTML=a.length?a.map(([r,u])=>{const v=l.ITEM_RULES[r],b=l.canRemoveInventoryItem(r),f=v?.[4]||"未確認のアイテム",ie=v?v[2]?`${v[2].toLocaleString()} G`:"非売品":"未確認";return`<article class="save-inventory-card" data-inventory-id="${r}">
        <button class="save-inventory-remove" data-inventory-clear="${r}" aria-label="削除${m(l.getItemName(r))}" title="削除${m(l.getItemName(r))}" ${b?"":"disabled"}>×</button>
        <div class="save-inventory-card-heading">${v?x(r):'<span class="save-item-empty">—</span>'}<h3>${v&&!v[1]?`<button class="save-inventory-name" data-jump-item="${r}">${m(l.getItemName(r))}</button>`:m(l.getItemName(r))}</h3></div>
        <div class="save-inventory-card-meta"><div class="save-inventory-labels"><span>${m(f)}</span><span>${ie}</span></div>
          <input type="number" data-inventory-quantity="${r}" aria-label="${m(l.getItemName(r))}個数" min="${b?0:u}" max="${u+c}" value="${u}"></div>
      </article>`}).join(""):'<p class="empty-results">条件に合う所持アイテムがありません。上からアイテムを選んで追加できます。</p>'}finally{N=!1}}}function Y(t,e){o.inventory||(o.inventory=[]);const a=o.inventory.find(c=>c.slot===t);a?a.itemId=e:o.inventory.push({slot:t,itemId:e})}function C(t,e,a=!0){if(!d)return;const c=d.inventory,p=c.filter(v=>v.itemId===t).length,s=!!l.ITEM_RULES[t]&&!l.ITEM_RULES[t][1],i=l.canRemoveInventoryItem(t)?0:p,r=s?p+l.INVENTORY_LIMIT-c.length:p,u=Math.max(i,Math.min(r,Math.trunc(Number(e)||0)));if(u>p){const v=new Set(c.map(f=>f.slot));let b=u-p;for(let f=0;b&&f<l.INVENTORY_LIMIT;f++)v.has(f)||(c.push({slot:f,itemId:t,name:l.getItemName(t)}),Y(f,t),b--)}else if(u<p){let v=p-u;for(let b=c.length-1;v&&b>=0;b--)c[b].itemId===t&&(Y(c[b].slot,65535),c.splice(b,1),v--)}a&&$()}function ae(){for(const t of["inventorySearch","inventoryCategory"])n(t).addEventListener(t==="inventorySearch"?"input":"change",$);n("btnResetInventoryFilters").onclick=()=>{n("inventorySearch").value="",n("inventoryCategory").value="",$()},n("btnAddInventory").onclick=()=>{const t=Number(n("inventoryItem").value);if(n("btnAddInventory").disabled||!d)return;const e=A().get(t)||0,a=Math.max(1,Math.trunc(Number(n("inventoryAddCount").value)||1));C(t,e+a)},n("saveInventoryList").onclick=t=>{const e=t.target.closest("button");if(!e||e.disabled)return;const a=e.closest("[data-inventory-id]"),c=Number(a.dataset.inventoryId);e.hasAttribute("data-inventory-clear")&&C(c,0)},n("saveInventoryList").onchange=t=>{if(N)return;const e=t.target.closest("[data-inventory-quantity]");if(!e)return;const a=Number(e.dataset.inventoryQuantity);C(a,e.value,!1),$((A().get(a)||0)>0)},n("btnClearInventory").onclick=()=>{if(!d)return;const t=[...A()].filter(([a])=>F(a)&&l.canRemoveInventoryItem(a)),e=t.reduce((a,[,c])=>a+c,0);if(!(!e||!confirm(`絞り込み結果から削除するアイテム ${e} 個？`))){for(const[a]of t)C(a,0,!1);$()}}}function se(t,e){const a=d.characters[t];t===0||!a||(a.statusByte=e==="dead"?a.statusByte|128:a.statusByte&127,o.characters[t]||(o.characters[t]={}),o.characters[t].statusByte=a.statusByte,ne(t,e==="party"))}function ne(t,e){const a=d?.characters[t];!a||t===0&&!e||(a.inParty=e,G(),h(),S!=null&&E(S))}function h(){const t=n("saveCharGrid");if(!t||!d)return;let e=d.characters.slice();if(w==="party"?e=e.filter(a=>a.inParty):w==="nonparty"?e=e.filter(a=>l.characterState(a)==="nonparty"):w==="dead"&&(e=e.filter(a=>l.characterState(a)==="dead")),q&&(e=e.filter(a=>a.name.toLowerCase().includes(q)||a.shortName.toLowerCase().includes(q)||a.className.toLowerCase().includes(q))),!e.length){t.innerHTML='<div class="profile-empty" style="grid-column:1/-1;">条件に合うキャラクターがいません</div>';return}t.innerHTML=e.map(a=>{const c=a.calcStats;return`
        <article class="save-char-card ${a.inParty?"in-party":""}" data-char-id="${a.id}" tabindex="0" role="button" aria-label="編集${m(a.name)}">
          <div class="card-top">
            <div class="card-portrait-wrap">
              ${j(a)}
            </div>
            <div class="card-title-wrap">
              <h3 class="card-char-name">${m(a.name)}${l.characterState(a)==="dead"?'<small class="save-dead-label">死亡</small>':""}</h3>
              <div class="card-char-meta">
                <span>Lv.${a.currentLevel}</span>
                <span>${m(a.className)}</span>

              </div>
            </div>
          </div>

          <div class="card-stat-bars">
            <div class="card-stat-row">
              <span class="card-stat-lbl">生命力</span>
              <span class="card-stat-val">${c.hp.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">攻撃力</span>
              <span class="card-stat-val">${c.atk.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">防御力</span>
              <span class="card-stat-val">${c.def.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">魔力</span>
              <span class="card-stat-val">${c.mag.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">魔法防御力</span>
              <span class="card-stat-val">${c.ama.toLocaleString()}</span>
            </div>
            <div class="card-stat-row">
              <span class="card-stat-lbl">移動力</span>
              <span class="card-stat-val">${c.mov}</span>
            </div>
          </div>
        </article>
      `}).join(""),t.querySelectorAll(".save-char-card").forEach(a=>{a.onkeydown=c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),a.click())},a.onclick=()=>{const c=Number(a.dataset.charId);re(c)}})}function re(t){S=t,E(t),n("saveDrawer").hidden=!1,n("btnCloseDrawer").focus()}function M(){S=null,n("saveDrawer")&&(n("saveDrawer").hidden=!0),h()}function K(t){const e=l.baseStats(t.stats,t.equipIds),a=t.equipIds.map((c,p)=>l.canEquip(c,t.classId,p)?c:65535);a.every((c,p)=>c===t.equipIds[p])||(t.equipIds=a,t.equipNames=a.map(l.getItemName),t.stats=l.equippedStats(e,a),o.characters[t.id]||(o.characters[t.id]={}),Object.assign(o.characters[t.id],{equipIds:a.slice(),stats:{...t.stats}}),y(t))}function E(t){const e=d.characters[t];if(!e)return;const a=n("saveDrawerPanel"),c=e.calcStats,p=l.CLASS_NAMES.map((i,r)=>`<option value="${r}" ${e.classId===r?"selected":""}>${i}</option>`).join("");function s(i,r,u){let v=`<option value="65535" ${r===65535?"selected":""}>（装備なし）</option>`;return P()&&P().item_names&&P().item_names.forEach((b,f)=>{l.canEquip(f,e.classId,i)&&!l.ITEM_RULES[f]?.[1]&&(v+=`<option value="${f}" ${r===f?"selected":""}>${m(k(f))}</option>`)}),`<div class="save-equip-control"><span data-equip-icon="${i}">${x(r)}</span><select class="equip-select" data-slot="${i}" aria-label="装備を選択">${v}</select></div>`}a.innerHTML=`
      <div class="drawer-header profile-heading character-profile-heading">
        <div class="drawer-char-header">
          <div class="drawer-portrait">${j(e)}</div>
          <div class="drawer-char-info">
            <div class="save-name-row"><h2>${m(e.name)}</h2><select id="selCharacterState" aria-label="キャラクターの状態" ${e.id===0?"disabled":""}>${[["party","加入済み"],["dead","死亡"],["nonparty","未加入"]].map(([i,r])=>`<option value="${i}" ${l.characterState(e)===i?"selected":""}>${r}</option>`).join("")}</select></div>
            <dl class="character-identity">
              <div><dt>名前</dt><dd>${m(e.fullName||e.name)}</dd></div>
              <div><dt>性別</dt><dd>${e.sex}</dd></div>
              <div><dt>年齢</dt><dd>${e.age}</dd></div>

              <div><dt>種族</dt><dd data-save-race>${m(e.raceName)}</dd></div>
              <div><dt>職業</dt><dd><select id="selDrawerClass">${p}</select></dd></div>
            </dl>
          </div>
        </div>
        <button id="btnCloseDrawer" class="drawer-close" aria-label="閉じる">×</button>
      </div>
      <div id="saveBattleStats">${J(c)}</div>
      <section class="formula-section-card character-attributes">
        <h3><span>基礎能力</span><button id="btnMaxCharStats" class="btn-subtle">能力を最大にする</button></h3>
        <div class="stats-edit-grid">
          ${l.STAT_KEYS.filter(i=>!["MOV","REN"].includes(i)).map(i=>{const r=l.baseStats(e.stats,e.equipIds)[i];return`<div class="stat-edit-box"><label for="saveStat-${i}">${l.STAT_NAMES[i]}</label><div class="stat-edit-value"><span data-stat-display="${i}">${r}</span><input id="saveStat-${i}" type="number" class="input-stat" data-stat="${i}" aria-label="${l.STAT_NAMES[i]}" min="0" max="${l.STAT_LIMITS[i]}" value="${r}"></div></div>`}).join("")}
        </div>
      </section>

      <!-- 装備の設定 -->
      <section class="formula-section-card">
        <h3><span>装備の設定</span><button id="btnStrongestEquipment" class="btn-subtle">最強装備</button></h3>
        <div class="equip-slots-grid">
          <div class="equip-slot-item">
            <span class="equip-slot-label">武器</span>
            ${s(0,e.equipIds[0])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">鎧</span>
            ${s(1,e.equipIds[1])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">盾・小手</span>
            ${s(2,e.equipIds[2])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">アイテム 1</span>
            ${s(3,e.equipIds[3])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">アイテム 2</span>
            ${s(4,e.equipIds[4])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">アイテム 3</span>
            ${s(5,e.equipIds[5])}
          </div>
          <div class="equip-slot-item">
            <span class="equip-slot-label">アイテム 4</span>
            ${s(6,e.equipIds[6])}
          </div>
        </div>
      </section>

      <!-- 15 職業レベルと経験値 -->
      <section class="formula-section-card">
        <h3>
          <span>職業レベル</span>
          <button id="btnMaxCharClasses" class="btn-subtle" style="font-size:16px;padding:3px 8px;">全職業を解放 25 レベル</button>
        </h3>
        <div class="class-levels-grid">
          ${l.CLASS_NAMES.map((i,r)=>{const u=e.classLevels[r],v=u!==255;return`
              <div class="class-level-item ${v?"unlocked":""}">
                <span>${i}</span>
                <div class="class-level-inputs">
                  <label style="font-size:16px;color:var(--muted);">Lv</label>
                  <input type="number" class="input-class-lv" data-class-idx="${r}" min="0" max="25" value="${v?u:""}" placeholder="未解放">
                </div>
              </div>
            `}).join("")}
        </div>
      </section>
    `,n("btnCloseDrawer").onclick=M,n("btnStrongestEquipment").onclick=()=>{var r;const i=l.baseStats(e.stats,e.equipIds);for(let u=0;u<3;u++){const b=[...a.querySelector(`.equip-select[data-slot="${u}"]`).options].find(f=>f.value!=="65535");e.equipIds[u]=b?Number(b.value):65535}e.equipNames=e.equipIds.map(l.getItemName),e.stats=l.equippedStats(i,e.equipIds),(r=o.characters)[t]||(r[t]={}),Object.assign(o.characters[t],{equipIds:e.equipIds.slice(),stats:{...e.stats}}),y(e),h(),E(t)},n("selCharacterState").onchange=i=>se(t,i.target.value),n("selDrawerClass").onchange=i=>{const r=parseInt(i.target.value,10);e.classId=r,e.className=l.CLASS_NAMES[r]||`職業 #${r}`,e.classLevels[r]===255&&(e.classLevels[r]=0),e.currentLevel=e.classLevels[r],K(e),o.characters[t]||(o.characters[t]={}),o.characters[t].classId=r,o.characters[t].classLevels=e.classLevels.slice(),y(e),E(t),h()},a.querySelectorAll(".input-stat").forEach(i=>{i.oninput=r=>{const u=r.target.dataset.stat,v=Math.max(0,Math.min(l.STAT_LIMITS[u],parseInt(r.target.value,10)||0)),b=l.baseStats(e.stats,e.equipIds);b[u]=v,e.stats=l.equippedStats(b,e.equipIds),r.target.value=v,a.querySelector(`[data-stat-display="${u}"]`).textContent=v,o.characters[t]||(o.characters[t]={}),o.characters[t].stats||(o.characters[t].stats={}),o.characters[t].stats={...e.stats},y(e),O(e.calcStats),h()}}),n("btnMaxCharStats").onclick=()=>{const i=l.baseStats(e.stats,e.equipIds);l.STAT_KEYS.forEach(r=>{r!=="MOV"&&r!=="REN"&&(i[r]=l.STAT_LIMITS[r])}),e.stats=l.equippedStats(i,e.equipIds),o.characters[t]||(o.characters[t]={}),o.characters[t].stats=Object.assign({},e.stats),y(e),E(t)},a.querySelectorAll(".equip-select").forEach(i=>{i.onchange=r=>{const u=parseInt(r.target.dataset.slot,10),v=parseInt(r.target.value,10);if(!l.canEquip(v,e.classId,u))return;const b=l.baseStats(e.stats,e.equipIds);e.equipIds[u]=v,e.stats=l.equippedStats(b,e.equipIds),e.equipNames[u]=l.getItemName(v),o.characters[t]||(o.characters[t]={}),o.characters[t].equipIds||(o.characters[t].equipIds=e.equipIds.slice()),o.characters[t].equipIds[u]=v,o.characters[t].stats={...e.stats},y(e),O(e.calcStats),a.querySelector(`[data-equip-icon="${u}"]`).innerHTML=x(v),h()}}),a.querySelectorAll(".input-class-lv").forEach(i=>{i.onchange=r=>{const u=parseInt(r.target.dataset.classIdx,10),v=r.target.value.trim(),b=v===""?255:Math.max(0,Math.min(25,parseInt(v,10)||0));e.classLevels[u]=b,e.classId===u&&b!==255&&(e.currentLevel=b),o.characters[t]||(o.characters[t]={}),o.characters[t].classLevels||(o.characters[t].classLevels=e.classLevels.slice()),o.characters[t].classLevels[u]=b,r.target.value=b===255?"":b,y(e),O(e.calcStats),h()}}),n("btnMaxCharClasses").onclick=()=>{e.classLevels=new Array(15).fill(25),e.currentLevel=25,o.characters[t]||(o.characters[t]={}),o.characters[t].classLevels=e.classLevels.slice(),y(e),E(t),h()}}function O(t){n("saveBattleStats")&&(n("saveBattleStats").innerHTML=J(t))}window.AressSaveEditorUI={init:z,render:()=>{z(),d&&V()},loadSampleSave:T}})();
