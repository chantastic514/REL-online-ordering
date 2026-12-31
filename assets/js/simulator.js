const fields = [...document.querySelectorAll('input')];
const results = document.querySelectorAll('.results strong');
const money = new Intl.NumberFormat(document.documentElement.lang, {style:'currency', currency:'CAD',minimumFractionDigits:0,maximumFractionDigits:2});
function calculate(){
  const [orders,average,rate,,cost] = fields.map(field=>field.valueAsNumber);
  fields[3].max=orders;
  const count=Math.min(orders,fields[3].valueAsNumber);
  const fr=document.documentElement.lang.startsWith('fr');
  const portion=fr ? count+' sur '+orders : count+' of '+orders;
  document.querySelectorAll('output').forEach((out,i)=>{
    out.value=[orders,money.format(average),rate+' %',portion][i];
    fields[i].setAttribute('aria-valuetext',out.value);
  });
  const sales=count*average;
  const fees=sales*rate/100;
  const valid=fields[4].validity.valid && Number.isFinite(cost);
  document.querySelector('#error').hidden=valid;
  const net=fees-cost;
  [sales,fees,cost,net,net*12].forEach((value,i)=>{
    results[i].textContent=valid||i<2?money.format(value):'—';
  });
}
fields.forEach(field=>field.addEventListener('input',calculate));
calculate();

const steps = [...document.querySelectorAll('.steps button')];
const panels = [...document.querySelectorAll('.screen > div')];
function showStep(index) {
  steps.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  panels.forEach((panel,i)=>panel.hidden=i!==index);
}
steps.forEach((button,i)=>button.addEventListener('click',()=>showStep(i)));
panels.forEach((panel,i)=>panel.querySelector('button').addEventListener('click',()=>{
  const next=(i+1)%steps.length;
  showStep(next);
  steps[next].focus({preventScroll:true});
}));
