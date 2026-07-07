import{STEEL_RATIOS as SR,STEEL_WORK as SW,NORM_BT,NORM_GACH,NORM_DA,NORM_MAI,NORM_BA_BOT,NORM_SON,NORM_SIKA,MATERIALS}from'./constants.js';
// Helpers
const R2=v=>Math.ceil(v*100)/100; // ROUNDUP 2 decimal
function steelMats(Wt){return{thep:Wt*SW.thep,kem:Wt*SW.kem_buoc,que:Wt*SW.que_han};}
function btM250Mats(V){return{bt_tuoi:V,xm:V*NORM_BT.bt_m250.xm,cat:V*NORM_BT.bt_m250.cat,da:V*NORM_BT.bt_m250.da};}
function btM100Mats(V){return{xm:V*NORM_BT.bt_lot_m100.xm,cat:V*NORM_BT.bt_lot_m100.cat,da:V*NORM_BT.bt_lot_m100.da};}
function sikaMats(S){return{xm_quet:S*NORM_SIKA.quet.xm,sika_quet:S*NORM_SIKA.quet.sika,xm_can:S*NORM_SIKA.can_ho.xm,cat_can:S*NORM_SIKA.can_ho.cat_xayto,sika_can:S*NORM_SIKA.can_ho.sika};}
function toTratMats(S){return{xm:S*NORM_BT.to_trat.xm,cat:S*NORM_BT.to_trat.cat_xayto};}
function sonTrongMats(S){return{bot:S*NORM_BA_BOT.trong,lot:S*NORM_SON.trong.lot,phu:S*NORM_SON.trong.phu};}
function sonNgoaiMats(S){return{bot:S*NORM_BA_BOT.ngoai,ct:S*NORM_SON.ngoai.chong_tham,lot:S*NORM_SON.ngoai.lot,phu:S*NORM_SON.ngoai.phu};}

export function calculate(inp,opts){
  const{a,b,na,nb,h1,h2,h,n,am,a2,ast,sbc,nwc,lb,sc,sc1,sxq,sc2,hd_stone,ntc}=inp;
  const{roof_option,ceiling_option,rn_concrete:Rn,labor_rate:C}=opts;
  const I={}; // intermediates
  const items=[]; // all line items {module,section,desc,unit,qty,mat_code,group}
  // Accumulators for materials
  const MQ={}; // material quantities by VT code
  function addMat(code,qty){MQ[code]=(MQ[code]||0)+qty;}

  // === SHARED INTERMEDIATES ===
  const hs=R2(b/40); I.hs=hs;
  const hd=b/11; I.hd=hd;
  const Sm=b*am; // DT mái / trần phòng che thang

  // === MODULE A — Mái phòng che thang ===
  if(roof_option==='A1'){
    // A1: Mái BTCT
    const Vsm=hs*b*am; I.Vsm=Vsm;
    const mBT=btM250Mats(Vsm);
    addMat('VT-001',mBT.bt_tuoi);addMat('VT-003',mBT.xm);addMat('VT-004',mBT.cat);addMat('VT-005',mBT.da);
    const Wt_a=Vsm*SR.san; const sA=steelMats(Wt_a);
    addMat('VT-006',sA.thep);addMat('VT-007',sA.kem);addMat('VT-008',sA.que);
    // Chống thấm sàn mái
    const sk=sikaMats(Sm);
    addMat('VT-003',sk.xm_quet+sk.xm_can);addMat('VT-009',sk.cat_can);addMat('VT-032',sk.sika_quet+sk.sika_can);
    // Tô trần + sơn trong
    const tt=toTratMats(Sm);addMat('VT-003',tt.xm);addMat('VT-009',tt.cat);
    const sn=sonTrongMats(Sm);addMat('VT-025',sn.bot);addMat('VT-028',sn.lot);addMat('VT-030',sn.phu);
  }else if(roof_option==='A2'){
    // A2: Mái tôn
    const Sm_p=b*(am+0.1*2);
    const Smt=Sm_p*NORM_MAI.ton.hcb; I.Smt=Smt;
    addMat('VT-022',Smt*NORM_MAI.ton.vt);addMat('VT-024',Smt*NORM_MAI.ton.sat_hop);
    // Trần thạch cao
    addMat('VT-021',Sm);
    const sn=sonTrongMats(Sm);addMat('VT-025',sn.bot);addMat('VT-028',sn.lot);addMat('VT-030',sn.phu);
  }else{
    // A3: Mái ngói
    const Sm_p=b*(am+0.1*2);
    const Smn=Sm_p*NORM_MAI.ngoi.hcb; I.Smn=Smn;
    addMat('VT-023',Smn*NORM_MAI.ngoi.vt);addMat('VT-024',Smn*NORM_MAI.ngoi.sat_hop);
    addMat('VT-021',Sm);
    const sn=sonTrongMats(Sm);addMat('VT-025',sn.bot);addMat('VT-028',sn.lot);addMat('VT-030',sn.phu);
  }

  // === MODULE B — BT dầm sàn các tầng ===
  const Vs2=hs*a2*b; I.Vs2=Vs2;
  const Vs=hs*(a*(n-2)+ast)*b; I.Vs=Vs;
  const Vd=hd*(0.2*((a*na+b*nb)*(n-1)+ast*2)+0.1*b); I.Vd=Vd;
  const Vbc=0.12*sbc; I.Vbc=Vbc;
  // BT tươi + vật tư cho Vs2,Vs,Vd,Vbc
  for(const V of[Vs2,Vs,Vd,Vbc]){
    const m=btM250Mats(V);
    addMat('VT-001',m.bt_tuoi);addMat('VT-003',m.xm);addMat('VT-004',m.cat);addMat('VT-005',m.da);
  }
  // Ca bơm
  addMat('VT-002',n-1);

  // === MODULE C — Trần các tầng ===
  const Str=(a*(n-1)+a2)*b; I.Str=Str;
  if(ceiling_option==='C1'){
    const tt=toTratMats(Str);addMat('VT-003',tt.xm);addMat('VT-009',tt.cat);
    const sn=sonTrongMats(Str);addMat('VT-025',sn.bot);addMat('VT-028',sn.lot);addMat('VT-030',sn.phu);
  }else{
    addMat('VT-021',Str);
    addMat('VT-025',Str*NORM_BA_BOT.trong);
    addMat('VT-028',Str*0.15);addMat('VT-030',Str*0.15);
  }

  // === MODULE D — Phần còn lại ===
  // D1: Thép sàn t2
  const Wt_d1=Vs2*SR.san;const s1=steelMats(Wt_d1);addMat('VT-006',s1.thep);addMat('VT-007',s1.kem);addMat('VT-008',s1.que);
  // D2: Dầm mái phòng che thang
  const hdm=b/14; I.hdm=hdm;
  const Vdm=0.2*hdm*(am*na+b*2); I.Vdm=Vdm;
  const mDm=btM250Mats(Vdm);addMat('VT-003',mDm.xm);addMat('VT-004',mDm.cat);addMat('VT-005',mDm.da);
  const Wt_d2=Vdm*SR.dam;const s2=steelMats(Wt_d2);addMat('VT-006',s2.thep);addMat('VT-007',s2.kem);addMat('VT-008',s2.que);
  // D3: Thép sàn còn lại
  const Wt_d3=Vs*SR.san;const s3=steelMats(Wt_d3);addMat('VT-006',s3.thep);addMat('VT-007',s3.kem);addMat('VT-008',s3.que);
  // D4: Thép dầm
  const Wt_d4=Vd*SR.dam;const s4=steelMats(Wt_d4);addMat('VT-006',s4.thep);addMat('VT-007',s4.kem);addMat('VT-008',s4.que);
  // D5: Nền
  const Vn=0.08*a*b; I.Vn=Vn;
  const mN=btM250Mats(Vn);addMat('VT-003',mN.xm);addMat('VT-004',mN.cat);addMat('VT-005',mN.da);
  const Wt_d5=Vn*SR.nen;const s5=steelMats(Wt_d5);addMat('VT-006',s5.thep);addMat('VT-007',s5.kem);addMat('VT-008',s5.que);
  // D6: Đà kiềng
  const hdk=b/13; I.hdk=hdk;
  const Vdk=0.2*hdk*(a*na+b*nb); I.Vdk=Vdk;
  const mDk=btM250Mats(Vdk);addMat('VT-003',mDk.xm);addMat('VT-004',mDk.cat);addMat('VT-005',mDk.da);
  const Wt_d6=Vdk*SR.da_kieng;const s6=steelMats(Wt_d6);addMat('VT-006',s6.thep);addMat('VT-007',s6.kem);addMat('VT-008',s6.que);
  // D7: Cột
  const Ps=(hs*2500*1.1+150*1.3)*b*(a2+am+0.8*2+a*(n-1));
  const Pd=0.2*hd*((a*na+b*nb)*n+(am+b)*2)*2500*1.1;
  const Pc=Math.pow(0.2,2)*na*nb*(h1+h2+h*(n-3)+2.5)*2500*1.1;
  const St_d7=(a*na+b*nb)*(h1+h2+h*(n-3))+(am+b)*2.5*2+(a-am)*1.1*2;
  const Pt=St_d7*180*1.1;
  const P=Ps+Pd+Pc+Pt; I.P=P;
  const Stdc=1.3*P*1.4/Rn; I.Stdc=Stdc;
  const Vc=Stdc*(h1+h2+2.5+h*(n-3)); I.Vc=Vc;
  const mC=btM250Mats(Vc);addMat('VT-003',mC.xm);addMat('VT-004',mC.cat);addMat('VT-005',mC.da);
  const Wt_d7=Vc*SR.cot;const s7=steelMats(Wt_d7);addMat('VT-006',s7.thep);addMat('VT-007',s7.kem);addMat('VT-008',s7.que);
  // D8: Móng băng
  const SM=P/12000; I.SM=SM;
  const hdm_mb=b/7;const bdm_mb=0.6*hdm_mb;
  const VM=SM*0.3+bdm_mb*hdm_mb*b*nb; I.VM=VM;
  const mM=btM250Mats(VM);addMat('VT-003',mM.xm);addMat('VT-004',mM.cat);addMat('VT-005',mM.da);
  const Wt_d8=VM*SR.mong_bang;const s8=steelMats(Wt_d8);addMat('VT-006',s8.thep);addMat('VT-007',s8.kem);addMat('VT-008',s8.que);
  // D9: BT lót
  const VL=(SM+a*b)*0.05; I.VL=VL;
  const mL=btM100Mats(VL);addMat('VT-003',mL.xm);addMat('VT-004',mL.cat);addMat('VT-005',mL.da);
  // D10: Cầu thang
  const Vct=b*2*0.1*(n-1); I.Vct=Vct;
  const mCt=btM250Mats(Vct);addMat('VT-003',mCt.xm);addMat('VT-004',mCt.cat);addMat('VT-005',mCt.da);
  const Wt_d10=Vct*SR.cau_thang;const s10=steelMats(Wt_d10);addMat('VT-006',s10.thep);addMat('VT-007',s10.kem);addMat('VT-008',s10.que);
  // D11: Bậc thang gạch thẻ
  const Vgt=0.18*0.3/2*20*(n-1)+0.18*0.35*b*(ntc-1); I.Vgt=Vgt;
  addMat('VT-010',Vgt*NORM_BT.xay_tuong_the.gach_the);addMat('VT-003',Vgt*NORM_BT.xay_tuong_the.xm);addMat('VT-009',Vgt*NORM_BT.xay_tuong_the.cat_xayto);
  // D12: Tường
  const St=(a+b)*(h1+h2+h*(n-3))*2+(am+b)*2.5*2+(a-am)*1.1*2*2;
  const St_minus_Sc=St-sc;
  addMat('VT-011',St_minus_Sc*65);addMat('VT-003',St_minus_Sc*5.5);addMat('VT-009',St_minus_Sc*0.025);
  const Stn=St-sc1-sxq;
  const Stt=St*2-Stn-sxq;
  I.St=St;I.Stn=Stn;I.Stt=Stt;
  // Tô trong
  const ttIn=toTratMats(Stt);addMat('VT-003',ttIn.xm);addMat('VT-009',ttIn.cat);
  // Tô ngoài
  const ttOut=toTratMats(Stn);addMat('VT-003',ttOut.xm);addMat('VT-009',ttOut.cat);
  // Bả + sơn tường
  const snIn=sonTrongMats(Stt);addMat('VT-025',snIn.bot);addMat('VT-028',snIn.lot);addMat('VT-030',snIn.phu);
  const snOut=sonNgoaiMats(Stn);addMat('VT-026',snOut.bot);addMat('VT-027',snOut.ct);addMat('VT-029',snOut.lot);addMat('VT-031',snOut.phu);
  // D13: Gạch WC, sân thượng, ban công, đá granite...
  // (a) Ốp gạch WC
  const Sgt=nwc*15;
  addMat('VT-012',Sgt*NORM_GACH.op_gach_wc.gach);addMat('VT-033',Sgt*NORM_GACH.op_gach_wc.keo_dan);addMat('VT-034',Sgt*NORM_GACH.op_gach_wc.keo_ron);
  // (b) Lát nền WC
  const Swc=nwc*3;
  addMat('VT-013',Swc*NORM_GACH.lat_gach_ct.gach);addMat('VT-033',Swc*NORM_GACH.lat_gach_ct.keo_dan);addMat('VT-034',Swc*NORM_GACH.lat_gach_ct.keo_ron);
  // (c) Chống thấm WC
  const skWC=sikaMats(Swc);addMat('VT-003',skWC.xm_quet+skWC.xm_can);addMat('VT-009',skWC.cat_can);addMat('VT-032',skWC.sika_quet+skWC.sika_can);
  // (d) Sân thượng
  const Sst_area=(a+ast-am)*b;
  addMat('VT-015',Sst_area*NORM_GACH.lat_gach_ct.gach);addMat('VT-033',Sst_area*NORM_GACH.lat_gach_ct.keo_dan);addMat('VT-034',Sst_area*NORM_GACH.lat_gach_ct.keo_ron);
  const skST=sikaMats(Sst_area);addMat('VT-003',skST.xm_quet+skST.xm_can);addMat('VT-009',skST.cat_can);addMat('VT-032',skST.sika_quet+skST.sika_can);
  // (e) Gạch nền còn lại
  const Sgn=a*b*n-Swc-Sst_area;
  addMat('VT-016',Sgn*NORM_GACH.lat_gach_thuong.gach);addMat('VT-003',Sgn*NORM_GACH.lat_gach_thuong.xm);addMat('VT-009',Sgn*NORM_GACH.lat_gach_thuong.cat_xayto);addMat('VT-034',Sgn*NORM_GACH.lat_gach_thuong.keo_ron);
  // (f) Đá granite mặt tiền
  const Sd1=b*hd_stone-sc2;
  addMat('VT-017',Sd1);addMat('VT-003',Sd1*NORM_DA.op_da_khac.xm);addMat('VT-009',Sd1*NORM_DA.op_da_khac.cat_xayto);
  // (g) Đá granite bậc tam cấp
  const Sd2=(0.18+0.35)*b*ntc;
  addMat('VT-018',Sd2);addMat('VT-003',Sd2*NORM_DA.op_da_khac.xm);addMat('VT-009',Sd2*NORM_DA.op_da_khac.cat_xayto);
  // (h) Đá granite cầu thang
  const Sd3=((0.18+0.32)*19+2)*(n-1);
  addMat('VT-019',Sd3);addMat('VT-003',Sd3*NORM_DA.op_da_khac.xm);addMat('VT-009',Sd3*NORM_DA.op_da_khac.cat_xayto);
  // (i) Đá granite bếp
  addMat('VT-020',lb);addMat('VT-003',lb*NORM_DA.op_da_bep.xm);addMat('VT-009',lb*NORM_DA.op_da_bep.cat_xayto);
  // (j) Dạ thang
  const Sdt=2*b*(n-1);
  const ttDT=toTratMats(Sdt);addMat('VT-003',ttDT.xm);addMat('VT-009',ttDT.cat);
  const snDT=sonTrongMats(Sdt);addMat('VT-025',snDT.bot);addMat('VT-028',snDT.lot);addMat('VT-030',snDT.phu);
  // (k) Ban công
  const Wt_bc=Vbc*SR.san;const sBC=steelMats(Wt_bc);addMat('VT-006',sBC.thep);addMat('VT-007',sBC.kem);addMat('VT-008',sBC.que);
  const Sbc_p=sbc+ast*b;
  const ttBC=toTratMats(Sbc_p);addMat('VT-003',ttBC.xm);addMat('VT-009',ttBC.cat);
  const snBC=sonNgoaiMats(Sbc_p);addMat('VT-026',snBC.bot);addMat('VT-027',snBC.ct);addMat('VT-029',snBC.lot);addMat('VT-031',snBC.phu);
  const skBC=sikaMats(sbc);addMat('VT-003',skBC.xm_quet+skBC.xm_can);addMat('VT-009',skBC.cat_can);addMat('VT-032',skBC.sika_quet+skBC.sika_can);
  addMat('VT-014',sbc*NORM_GACH.lat_gach_ct.gach);addMat('VT-033',sbc*NORM_GACH.lat_gach_ct.keo_dan);addMat('VT-034',sbc*NORM_GACH.lat_gach_ct.keo_ron);
  // D14: Sê nô
  const Vsn=hs*b*0.8*2; I.Vsn=Vsn;
  const mSn=btM250Mats(Vsn);addMat('VT-003',mSn.xm);addMat('VT-004',mSn.cat);addMat('VT-005',mSn.da);
  const Wt_sn=Vsn*SR.san;const sSn=steelMats(Wt_sn);addMat('VT-006',sSn.thep);addMat('VT-007',sSn.kem);addMat('VT-008',sSn.que);
  const Ssn1=b*0.8*2;
  const ttSn=toTratMats(Ssn1);addMat('VT-003',ttSn.xm);addMat('VT-009',ttSn.cat);
  const snSn=sonNgoaiMats(Ssn1);addMat('VT-026',snSn.bot);addMat('VT-027',snSn.ct);addMat('VT-029',snSn.lot);addMat('VT-031',snSn.phu);
  const skSn=sikaMats(Ssn1);addMat('VT-003',skSn.xm_quet+skSn.xm_can);addMat('VT-009',skSn.cat_can);addMat('VT-032',skSn.sika_quet+skSn.sika_can);

  // === MODULE E — Nhân công ===
  const laborRows=[
    {name:'Tầng trệt',area:a*b,coeff:1.5},
    {name:'Tầng lửng',area:a2*b,coeff:1.0},
    {name:'Phòng che thang',area:am*b,coeff:1.0},
    {name:'Sân thượng',area:(a+ast-am)*b,coeff:0.75},
    {name:'Các tầng còn lại',area:a*b*(n-3),coeff:1.0},
    {name:'Ban công',area:sbc,coeff:0.75},
  ];
  if(roof_option==='A1') laborRows.push({name:'Mái BTCT che thang',area:(am+0.8*2)*b,coeff:0.5});
  else if(roof_option==='A2') laborRows.push({name:'Mái tôn che thang',area:(am*1.08+0.8*2)*b,coeff:0.3});
  else laborRows.push({name:'Mái ngói che thang',area:(am*1.15+0.8*2)*b,coeff:0.5});
  let total_labor=0;
  laborRows.forEach(r=>{r.amount=r.area*C*r.coeff;total_labor+=r.amount;});
  I.total_labor=total_labor;

  // === TỔNG HỢP CHI PHÍ VẬT TƯ ===
  const priceMap={};MATERIALS.forEach(m=>{priceMap[m.code]=m.price;});
  let total_material=0;
  const matDetails=[];
  for(const[code,qty]of Object.entries(MQ)){
    const mat=MATERIALS.find(m=>m.code===code);
    if(!mat)continue;
    const amount=qty*(priceMap[code]||0);
    total_material+=amount;
    matDetails.push({code,name:mat.name,unit:mat.unit,group:mat.group,qty,price:priceMap[code],amount});
  }
  matDetails.sort((a,b)=>a.code.localeCompare(b.code));

  // Group by material group
  const byGroup={};
  matDetails.forEach(m=>{byGroup[m.group]=(byGroup[m.group]||0)+m.amount;});

  const grand_total=total_material+total_labor;
  const total_area=a*b*n;
  return{
    intermediates:I,
    summary:{total_material_cost:total_material,total_labor_cost:total_labor,grand_total,total_area_m2:total_area,cost_per_m2:grand_total/total_area},
    materials:matDetails,
    materialQty:MQ,
    byGroup,
    laborRows,
    laborRate:C,
  };
}

export function fmt(v,d=2){if(v==null)return'—';return v.toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});}
export function fmtMoney(v){if(v==null)return'—';return Math.round(v).toLocaleString('vi-VN')+' ₫';}
export function fmtMoneyShort(v){if(v==null)return'—';if(v>=1e9)return(v/1e9).toFixed(2).replace('.',',')+' tỷ';if(v>=1e6)return(v/1e6).toFixed(1).replace('.',',')+' triệu';return Math.round(v).toLocaleString('vi-VN')+' ₫';}
