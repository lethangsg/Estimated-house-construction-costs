import{INPUT_FIELDS,STEP_LABELS,BENCHMARK_INPUTS,BENCHMARK_OPTIONS,MATERIALS}from'./constants.js';
import{calculate,fmt,fmtMoney,fmtMoneyShort}from'./calc-engine.js';

let currentStep=0;
const totalSteps=4; // 0-3 = inputs, after calc = results
let inputs={...BENCHMARK_INPUTS};
let options={...BENCHMARK_OPTIONS};
let lastResult=null;

// === INIT ===
document.addEventListener('DOMContentLoaded',()=>{
  renderStepper();
  renderStepPanels();
  showStep(0);
});

// === STEPPER ===
function renderStepper(){
  const el=document.getElementById('stepper');
  el.innerHTML=STEP_LABELS.map((label,i)=>`
    <div class="step-item${i===0?' active':''}" data-step="${i}" onclick="window._goStep(${i})">
      <span class="step-num">${i+1}</span>${label}
    </div>
    ${i<STEP_LABELS.length-1?'<div class="step-connector"></div>':''}
  `).join('');
}
window._goStep=i=>{if(i<=currentStep||i===currentStep+1)showStep(i);};

function updateStepper(){
  document.querySelectorAll('.step-item').forEach((el,i)=>{
    el.classList.toggle('active',i===currentStep);
    el.classList.toggle('done',i<currentStep);
  });
}

// === STEP PANELS ===
function renderStepPanels(){
  const container=document.getElementById('step-panels');
  let html='';
  for(let s=0;s<4;s++){
    const fields=INPUT_FIELDS.filter(f=>f.step===s);
    html+=`<div class="card step-panel fade-in" id="panel-${s}" style="display:none">
      <div class="card-header"><h3>📋 Bước ${s+1}: ${STEP_LABELS[s]}</h3>
        <span style="font-size:.8rem;color:var(--text-muted)">${s+1}/${totalSteps}</span></div>
      <div class="card-body">`;
    if(s<3){
      html+=`<div class="form-grid">${fields.map(f=>`
        <div class="form-group">
          <label>${f.label} <span class="unit">(${f.unit})</span></label>
          <div class="input-wrap">
            <input type="number" id="inp-${f.key}" value="${inputs[f.key]}"
              step="${f.type==='int'?1:'any'}" min="${f.min}"
              ${f.tooltip?`data-tooltip="${f.tooltip}"`:''}>
            <span class="suffix">${f.unit}</span>
          </div>
        </div>`).join('')}</div>`;
    }else{
      // Step 3: Phương án
      html+=`<div class="section"><h4 class="section-title">🏠 Phương án mái phòng che thang</h4>
        <div class="option-group" id="roof-options">
          <div class="option-card${options.roof_option==='A1'?' selected':''}" onclick="window._setOpt('roof','A1')">
            <div class="option-title">A1 — Mái BTCT</div><div class="option-desc">Bê tông cốt thép, bền chắc</div></div>
          <div class="option-card${options.roof_option==='A2'?' selected':''}" onclick="window._setOpt('roof','A2')">
            <div class="option-title">A2 — Mái tôn</div><div class="option-desc">Nhẹ, chi phí thấp</div></div>
          <div class="option-card${options.roof_option==='A3'?' selected':''}" onclick="window._setOpt('roof','A3')">
            <div class="option-title">A3 — Mái ngói</div><div class="option-desc">Thẩm mỹ, cách nhiệt tốt</div></div>
        </div></div>
        <div class="section" style="margin-top:20px"><h4 class="section-title">🔲 Phương án trần các tầng</h4>
        <div class="option-group" id="ceiling-options">
          <div class="option-card${options.ceiling_option==='C1'?' selected':''}" onclick="window._setOpt('ceil','C1')">
            <div class="option-title">C1 — Tô trần</div><div class="option-desc">Tô trát + sơn trực tiếp BT</div></div>
          <div class="option-card${options.ceiling_option==='C2'?' selected':''}" onclick="window._setOpt('ceil','C2')">
            <div class="option-title">C2 — Trần thạch cao</div><div class="option-desc">Lắp trần thạch cao phẳng</div></div>
        </div></div>
        <div class="section" style="margin-top:20px"><h4 class="section-title">⚙️ Hằng số kỹ thuật</h4>
        <div class="form-grid">
          <div class="form-group"><label>Cường độ BT M250 (Rn)</label>
            <div class="input-wrap"><input type="number" id="inp-rn" value="${options.rn_concrete}" step="1000"><span class="suffix">VNĐ/m²</span></div></div>
          <div class="form-group"><label>Đơn giá nhân công gốc (C)</label>
            <div class="input-wrap"><input type="number" id="inp-labor" value="${options.labor_rate}" step="100000"><span class="suffix">VNĐ/m²</span></div></div>
        </div></div>`;
    }
    html+=`<div class="btn-group">
      ${s>0?'<button class="btn btn-secondary" onclick="window._prev()">← Quay lại</button>':''}
      ${s<3?`<button class="btn btn-primary" onclick="window._next()">Tiếp tục →</button>`
           :`<button class="btn btn-success btn-lg" onclick="window._calc()">🧮 Tính dự toán ngay</button>`}
    </div></div></div>`;
  }
  container.innerHTML=html;
}

window._setOpt=(type,val)=>{
  if(type==='roof'){options.roof_option=val;
    document.querySelectorAll('#roof-options .option-card').forEach(c=>c.classList.toggle('selected',c.textContent.includes(val)));
  }else{options.ceiling_option=val;
    document.querySelectorAll('#ceiling-options .option-card').forEach(c=>c.classList.toggle('selected',c.textContent.includes(val)));
  }
};

function readInputs(){
  INPUT_FIELDS.forEach(f=>{
    const el=document.getElementById(`inp-${f.key}`);
    if(el)inputs[f.key]=f.type==='int'?parseInt(el.value)||0:parseFloat(el.value)||0;
  });
  const rn=document.getElementById('inp-rn');
  const lr=document.getElementById('inp-labor');
  if(rn)options.rn_concrete=parseFloat(rn.value)||1150000;
  if(lr)options.labor_rate=parseFloat(lr.value)||2000000;
}

function showStep(s){
  readInputs();currentStep=s;updateStepper();
  document.querySelectorAll('.step-panel').forEach(p=>p.style.display='none');
  const panel=document.getElementById(`panel-${s}`);
  if(panel){panel.style.display='block';panel.classList.add('fade-in');}
  document.getElementById('results').classList.add('hidden');
}

window._next=()=>{if(currentStep<3)showStep(currentStep+1);};
window._prev=()=>{if(currentStep>0)showStep(currentStep-1);};

// === CALCULATE & RENDER ===
window._calc=()=>{
  readInputs();
  try{
    lastResult=calculate(inputs,options);
    renderResults(lastResult);
    document.querySelectorAll('.step-panel').forEach(p=>p.style.display='none');
    document.getElementById('results').classList.remove('hidden');
    window.scrollTo({top:0,behavior:'smooth'});
  }catch(e){alert('Lỗi tính toán: '+e.message);console.error(e);}
};

function renderResults(r){
  const{summary:s,materials:mats,laborRows,byGroup}=r;
  const el=document.getElementById('results');
  el.innerHTML=`
  <div class="slide-up">
    <!-- Summary Cards -->
    <div class="summary-grid">
      <div class="summary-card material"><div class="label">💰 Tổng chi phí vật tư</div>
        <div class="value">${fmtMoneyShort(s.total_material_cost)}</div>
        <div class="sub">${fmtMoney(s.total_material_cost)}</div></div>
      <div class="summary-card labor"><div class="label">👷 Tổng chi phí nhân công</div>
        <div class="value">${fmtMoneyShort(s.total_labor_cost)}</div>
        <div class="sub">${fmtMoney(s.total_labor_cost)}</div></div>
      <div class="summary-card total"><div class="label">📊 TỔNG CỘNG</div>
        <div class="value">${fmtMoneyShort(s.grand_total)}</div>
        <div class="sub">${fmtMoney(s.grand_total)}</div></div>
      <div class="summary-card unit"><div class="label">📐 Đơn giá / m²</div>
        <div class="value">${fmtMoneyShort(s.cost_per_m2)}</div>
        <div class="sub">Tổng DT sàn: ${fmt(s.total_area_m2,0)} m²</div></div>
    </div>

    <!-- Charts -->
    <div class="charts-grid">
      <div class="chart-container"><h4>📊 Cơ cấu chi phí theo nhóm vật tư</h4><canvas id="chart-group"></canvas></div>
      <div class="chart-container"><h4>📊 Vật tư vs Nhân công</h4><canvas id="chart-pie"></canvas></div>
    </div>

    <!-- Tabs -->
    <div class="tabs">
      <div class="tab active" onclick="window._tab('mat')">📦 Vật tư (${mats.length})</div>
      <div class="tab" onclick="window._tab('labor')">👷 Nhân công</div>
      <div class="tab" onclick="window._tab('inter')">🔬 Đại lượng trung gian</div>
    </div>

    <!-- Material Table -->
    <div id="tab-mat">
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>Vật tư</th><th>ĐV</th><th>Khối lượng</th><th>Đơn giá</th><th>Thành tiền</th></tr></thead>
        <tbody>${mats.map((m,i)=>`<tr>
          <td>${i+1}</td><td>${m.name}</td><td>${m.unit}</td>
          <td class="num">${fmt(m.qty)}</td><td class="num">${fmtMoney(m.price)}</td>
          <td class="num" style="font-weight:600">${fmtMoney(m.amount)}</td>
        </tr>`).join('')}
        <tr style="background:rgba(31,56,100,.06);font-weight:700">
          <td colspan="5" style="text-align:right">TỔNG VẬT TƯ</td>
          <td class="num" style="color:var(--primary)">${fmtMoney(s.total_material_cost)}</td>
        </tr></tbody>
      </table></div>
    </div>

    <!-- Labor Table -->
    <div id="tab-labor" class="hidden">
      <div class="card"><div class="card-body">
        <p style="margin-bottom:12px;font-size:.85rem;color:var(--text-secondary)">
          Phương án mái: <strong>${options.roof_option}</strong> | Đơn giá gốc C = ${fmtMoney(options.labor_rate)}</p>
        <div class="labor-row header"><span>Hạng mục</span><span>Diện tích (m²)</span><span>Hệ số</span><span>Thành tiền</span></div>
        ${laborRows.map(r=>`<div class="labor-row">
          <span>${r.name}</span><span>${fmt(r.area,1)}</span>
          <span>${(r.coeff*100).toFixed(0)}%</span><span style="font-weight:600">${fmtMoney(r.amount)}</span>
        </div>`).join('')}
        <div class="labor-row labor-total">
          <span>TỔNG NHÂN CÔNG</span><span></span><span></span><span>${fmtMoney(s.total_labor_cost)}</span>
        </div>
      </div></div>
    </div>

    <!-- Intermediates -->
    <div id="tab-inter" class="hidden">
      <div class="card"><div class="card-body">
        <div class="table-wrap"><table>
          <thead><tr><th>Đại lượng</th><th>Giá trị</th><th>Đơn vị</th></tr></thead>
          <tbody>${Object.entries(r.intermediates).map(([k,v])=>`<tr>
            <td><strong>${k}</strong></td><td class="num">${typeof v==='number'?fmt(v,4):v}</td>
            <td>${k.startsWith('V')||k==='VL'?'m³':k.startsWith('S')||k==='Str'?'m²':k==='P'?'kg':k.includes('total')?'VNĐ':'m'}</td>
          </tr>`).join('')}</tbody>
        </table></div>
      </div></div>
    </div>

    <!-- Action Buttons -->
    <div class="btn-group" style="justify-content:center;margin-top:32px;">
      <button class="btn btn-secondary" onclick="window._backToInput()">← Sửa thông số</button>
      <button class="btn btn-primary" onclick="window._runTests()">🧪 Chạy benchmark test</button>
    </div>
  </div>`;

  // Draw charts
  setTimeout(()=>{drawGroupChart(byGroup);drawPieChart(s);},100);
}

window._tab=id=>{
  document.querySelectorAll('.tabs .tab').forEach(t=>t.classList.remove('active'));
  ['mat','labor','inter'].forEach(t=>document.getElementById(`tab-${t}`).classList.add('hidden'));
  document.getElementById(`tab-${id}`).classList.remove('hidden');
  event.target.classList.add('active');
};

window._backToInput=()=>{
  document.getElementById('results').classList.add('hidden');
  showStep(3);
};

// === CHARTS (simple Canvas) ===
const COLORS=['#1F3864','#2E75B6','#4A90D9','#548235','#B45F06','#C00000','#6B5B95','#88B04B','#F7CAC9','#92A8D1','#955251','#B565A7'];

function drawGroupChart(byGroup){
  const canvas=document.getElementById('chart-group');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  const entries=Object.entries(byGroup).sort((a,b)=>b[1]-a[1]);
  const maxVal=Math.max(...entries.map(e=>e[1]));
  const W=canvas.parentElement.clientWidth-40;
  const barH=28;const gap=8;const labelW=80;
  canvas.width=W;canvas.height=(barH+gap)*entries.length+20;
  ctx.font='12px Inter,sans-serif';
  entries.forEach(([group,val],i)=>{
    const y=i*(barH+gap)+10;
    const barW=(W-labelW-120)*(val/maxVal);
    ctx.fillStyle=COLORS[i%COLORS.length];
    ctx.fillRect(labelW,y,barW,barH);
    ctx.fillStyle='#1A202C';ctx.textBaseline='middle';
    ctx.textAlign='right';ctx.fillText(group,labelW-8,y+barH/2);
    ctx.textAlign='left';ctx.fillText(fmtMoneyShort(val),labelW+barW+8,y+barH/2);
  });
}

function drawPieChart(summary){
  const canvas=document.getElementById('chart-pie');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  const size=Math.min(canvas.parentElement.clientWidth-40,260);
  canvas.width=size;canvas.height=size;
  const cx=size/2,cy=size/2,r=size/2-30;
  const data=[
    {label:'Vật tư',val:summary.total_material_cost,color:'#1F3864'},
    {label:'Nhân công',val:summary.total_labor_cost,color:'#B45F06'},
  ];
  const total=data.reduce((s,d)=>s+d.val,0);
  let startAngle=-Math.PI/2;
  data.forEach(d=>{
    const slice=d.val/total*Math.PI*2;
    ctx.beginPath();ctx.moveTo(cx,cy);
    ctx.arc(cx,cy,r,startAngle,startAngle+slice);
    ctx.fillStyle=d.color;ctx.fill();
    const mid=startAngle+slice/2;
    const lx=cx+Math.cos(mid)*(r*0.65);
    const ly=cy+Math.sin(mid)*(r*0.65);
    ctx.fillStyle='#fff';ctx.font='bold 13px Inter';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(`${(d.val/total*100).toFixed(1)}%`,lx,ly);
    startAngle+=slice;
  });
  ctx.font='11px Inter';ctx.fillStyle='#1A202C';ctx.textAlign='left';
  data.forEach((d,i)=>{
    const y=size-20+i*0;
    ctx.fillStyle=d.color;ctx.fillRect(10,size-40+i*18,12,12);
    ctx.fillStyle='#1A202C';ctx.fillText(`${d.label}: ${fmtMoneyShort(d.val)}`,28,size-30+i*18);
  });
}

// === BENCHMARK TESTS ===
window._runTests=()=>{
  const r=calculate(BENCHMARK_INPUTS,BENCHMARK_OPTIONS);
  const I=r.intermediates;
  const tests=[
    ['TC-01','hs',I.hs,0.1,0.001],
    ['TC-02','Vs2',I.Vs2,6.4,0.001],
    ['TC-03','Vs',I.Vs,16.4,0.001],
    ['TC-04','hd',I.hd,4/11,0.0001],
    ['TC-05','Vd',I.Vd,14.254,0.01],
    ['TC-06','Str',I.Str,304,0.001],
    ['TC-07','P',I.P,358994,100],
    ['TC-08','Stdc',I.Stdc,0.568,0.01],
    ['TC-09','Vc',I.Vc,6.59,0.1],
    ['TC-10','VM',I.VM,13.677,0.01],
    ['TC-11','VL',I.VL,5.496,0.01],
  ];
  // Labor tests
  const rA1=calculate(BENCHMARK_INPUTS,{...BENCHMARK_OPTIONS,roof_option:'A1'});
  const rA2=calculate(BENCHMARK_INPUTS,{...BENCHMARK_OPTIONS,roof_option:'A2'});
  const rA3=calculate(BENCHMARK_INPUTS,{...BENCHMARK_OPTIONS,roof_option:'A3'});
  tests.push(['TC-LABOR-A1','Nhân công A1',rA1.summary.total_labor_cost,708400000,1]);
  tests.push(['TC-LABOR-A2','Nhân công A2',rA2.summary.total_labor_cost,697392000,1]);
  tests.push(['TC-LABOR-A3','Nhân công A3',rA3.summary.total_labor_cost,712000000,1]);

  let allPass=true;
  let msg='🧪 KẾT QUẢ BENCHMARK TEST\n'+('='.repeat(50))+'\n';
  tests.forEach(([code,name,actual,expected,tolerance])=>{
    const diff=Math.abs(actual-expected);
    const pass=diff<=tolerance;
    if(!pass)allPass=false;
    msg+=`${pass?'✅':'❌'} ${code}: ${name} = ${typeof actual==='number'?actual.toFixed(4):actual} (kỳ vọng: ${expected}, sai số: ${diff.toFixed(4)}) ${pass?'PASS':'FAIL'}\n`;
  });
  msg+='\n'+(allPass?'🎉 TẤT CẢ 14 TEST PASS!':'⚠️ CÓ TEST FAIL!');
  alert(msg);
  console.log(msg);
};
