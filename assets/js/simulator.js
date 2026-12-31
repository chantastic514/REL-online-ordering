const fields = [...document.querySelectorAll('input')];
const results = document.querySelectorAll('.results strong');
const money = new Intl.NumberFormat(document.documentElement.lang, {style:'currency', currency:'CAD',minimumFractionDigits:0,maximumFractionDigits:2});
function calculate(){
  const [orders,average,rate,share,cost] = fields.map(field=>field.valueAsNumber);
  document.querySelectorAll('output').forEach((out,i)=>{
    out.value=[orders,money.format(average),rate+' %',share+' %'][i];
    fields[i].setAttribute('aria-valuetext',out.value);
  });
  const sales=orders*average*share/100;
  const fees=sales*rate/100;
  const valid=fields[4].validity.valid && Number.isFinite(cost);
  document.querySelector('#error').hidden=valid;
  document.querySelector('#fee0').textContent=money.format(fees);
  document.querySelector('#fee1').textContent=valid?money.format(cost):'—';
  const net=fees-cost;
  [sales,fees,cost,net,net*12].forEach((value,i)=>{
    results[i].textContent=valid||i<2?money.format(value):'—';
  });
}
fields.forEach(field=>field.addEventListener('input',calculate));
calculate();
