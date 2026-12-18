// Creates 15,000 SYNTHETIC records in a NEW database. Never use as real market data.
db = db.getSiblingDB('pharmaintel_ncr');
['companies','districts','medicines','sales'].forEach(x=>db.getCollection(x).drop());
const names=['Sun Pharma','Cipla','Dr Reddys Laboratories','Lupin','Alkem Laboratories','Zydus Lifesciences','Torrent Pharmaceuticals','Mankind Pharma','Glenmark Pharmaceuticals','Abbott India'];
const areas=['Central Delhi','East Delhi','New Delhi','North Delhi','North East Delhi','North West Delhi','Shahdara','South Delhi','South East Delhi','South West Delhi','West Delhi','Gurugram','Faridabad','Ghaziabad','Gautam Buddha Nagar'];
const drugs=['Paracetamol','Azithromycin','Metformin','Pantoprazole','Cetirizine','Amlodipine','Vitamin D3','Ibuprofen','Amoxicillin','ORS'];
const categories=['Analgesics','Anti-infectives','Antidiabetics','Gastrointestinal','Antiallergics','Cardiovascular','Vitamins','Analgesics','Anti-infectives','Hydration'];
db.companies.insertMany(names.map((name,i)=>({_id:'C'+String(i+1).padStart(2,'0'),name})));
db.districts.insertMany(areas.map((name,i)=>({_id:'D'+String(i+1).padStart(2,'0'),name})));
let meds=[];
for(let i=1;i<=150;i++) {let k=(i-1)%10;meds.push({_id:'M'+String(i).padStart(3,'0'),name:drugs[k]+' Product '+i,ingredient:drugs[k],category:categories[k],type:i%2?'Branded':'Generic',companyId:'C'+String(1+((i-1)%10)).padStart(2,'0'),unitPrice:20+(i*13)%180});}
meds[7].type='generic'; // deliberate category inconsistency
meds[8].unitPrice=-30; // deliberate invalid price
meds[149].companyId='C99'; // deliberate broken reference
db.medicines.insertMany(meds);
let batch=[];
for(let i=1;i<=14825;i++) {
  const medicineIndex=1+((i*37+Math.floor(i/19))%149);
  const districtIndex=1+((i*11+Math.floor(i/23))%15);
  const qty=1+((i*7)%35);
  const price=20+(medicineIndex*13)%180;
  batch.push({_id:'S'+String(i).padStart(5,'0'),medicineId:'M'+String(medicineIndex).padStart(3,'0'),districtId:'D'+String(districtIndex).padStart(2,'0'),quantity:qty,unitPrice:price,revenue:qty*price,month:'2026-'+String(1+((i-1)%12)).padStart(2,'0')});
  if(batch.length===1000){db.sales.insertMany(batch);batch=[];}
}
if(batch.length)db.sales.insertMany(batch);
// Deliberate cleaning examples, without changing the 15,000-document total.
const s=db.sales.findOne({_id:'S14821'});
db.sales.updateOne({_id:'S14822'},{$set:{medicineId:s.medicineId,districtId:s.districtId,quantity:s.quantity,unitPrice:s.unitPrice,revenue:s.revenue,month:s.month}});
db.sales.updateOne({_id:'S14823'},{$set:{quantity:null}});
db.sales.updateOne({_id:'S14824'},{$set:{medicineId:'M999'}});
db.sales.updateOne({_id:'S14825'},{$set:{revenue:-50}});
print('CREATED: companies='+db.companies.countDocuments({})+', districts='+db.districts.countDocuments({})+', medicines='+db.medicines.countDocuments({})+', sales='+db.sales.countDocuments({}));
