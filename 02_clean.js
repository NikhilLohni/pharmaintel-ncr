db = db.getSiblingDB('pharmaintel_ncr');
print('BEFORE total='+['companies','districts','medicines','sales'].reduce((n,c)=>n+db.getCollection(c).countDocuments({}),0));
db.medicines.updateOne({_id:'M008'},{$set:{type:'Generic'}});
db.medicines.updateOne({_id:'M009'},{$set:{unitPrice:137}}); // synthetic intended formula: 20+(9*13)%180
db.medicines.deleteOne({_id:'M150'}); // broken company reference
// Duplicate, missing quantity, broken medicine reference, invalid revenue.
db.sales.deleteMany({_id:{$in:['S14822','S14823','S14824','S14825']}});
print('AFTER: companies='+db.companies.countDocuments({})+', districts='+db.districts.countDocuments({})+', medicines='+db.medicines.countDocuments({})+', sales='+db.sales.countDocuments({}));
