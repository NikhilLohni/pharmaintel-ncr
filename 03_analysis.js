db = db.getSiblingDB('pharmaintel_ncr');
// First create an easy-to-query analysis collection with company, drug, category and type.
db.analysis.drop();
db.sales.aggregate([
 {$lookup:{from:'medicines',localField:'medicineId',foreignField:'_id',as:'m'}},{$unwind:'$m'},
 {$lookup:{from:'companies',localField:'m.companyId',foreignField:'_id',as:'c'}},{$unwind:'$c'},
 {$lookup:{from:'districts',localField:'districtId',foreignField:'_id',as:'d'}},{$unwind:'$d'},
 {$project:{_id:1,district:'$d.name',drug:'$m.ingredient',company:'$c.name',category:'$m.category',type:'$m.type',quantity:1,revenue:1}},
 {$out:'analysis'}
]).toArray();
print('Analysis records='+db.analysis.countDocuments({}));
// Reusable simple function: group, sort and display one leader per district.
function leaders(label,key,metric){
 print('\n'+label);
 printjson(db.analysis.aggregate([
  {$group:{_id:{district:'$district',item:'$'+key},total:{$sum:'$'+metric}}},
  {$sort:{total:-1}},
  {$group:{_id:'$_id.district',leader:{$first:'$_id.item'},total:{$first:'$total'}}},
  {$sort:{_id:1}}
 ]).toArray());
}
leaders('1. Highest-selling drug in each district','drug','quantity');
leaders('2. Company leader by units in each district','company','quantity');
leaders('3. Company leader by revenue in each district','company','revenue');
print('\n4. Generic versus branded performance');
printjson(db.analysis.aggregate([{$group:{_id:'$type',units:{$sum:'$quantity'},revenue:{$sum:'$revenue'},transactions:{$sum:1}}},{$sort:{revenue:-1}}]).toArray());
print('\n5. Company revenue share by district (first 20 rows)');
printjson(db.analysis.aggregate([
 {$group:{_id:{district:'$district',company:'$company'},revenue:{$sum:'$revenue'}}},
 {$group:{_id:'$_id.district',total:{$sum:'$revenue'},companies:{$push:{name:'$_id.company',revenue:'$revenue'}}}},
 {$unwind:'$companies'},{$project:{_id:0,district:'$_id',company:'$companies.name',revenue:'$companies.revenue',sharePct:{$round:[{$multiply:[{$divide:['$companies.revenue','$total']},100]},2]}}},
 {$sort:{district:1,sharePct:-1}},{$limit:20}
]).toArray());
leaders('6. Top therapeutic category by district','category','revenue');
