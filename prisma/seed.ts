import "dotenv/config";
import bcrypt from "bcryptjs";
import {PrismaClient} from "@prisma/client";
import {categories,products} from "../src/lib/catalog";
const prisma=new PrismaClient();
const slugify=(s:string)=>s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
async function main(){
 const email=(process.env.ADMIN_EMAIL||"admin@motora.pk").trim().toLowerCase();
 if(!process.env.ADMIN_PASSWORD)throw new Error("Set ADMIN_PASSWORD in .env before seeding the administrator.");
 const passwordHash=await bcrypt.hash(process.env.ADMIN_PASSWORD,12);
 await prisma.adminUser.upsert({where:{email},create:{name:"Store Administrator",email,passwordHash,role:"ADMIN"},update:{passwordHash,active:true}});
 const settings:Record<string,{value:any;groupName:string}>={
  brandName:{value:"MOTORA",groupName:"brand"},tagline:{value:"Drive in comfort",groupName:"brand"},
  announcement:{value:"Thoughtful protection for everyday journeys",groupName:"storefront"},
  logoUrl:{value:"",groupName:"brand"},primaryColor:{value:"#253b32",groupName:"brand"},accentColor:{value:"#b66a3c",groupName:"brand"},
  contactEmail:{value:"hello@motora.pk",groupName:"contact"},whatsapp:{value:"923001234567",groupName:"contact"},
  freeShippingThreshold:{value:15000,groupName:"shipping"},currency:{value:"PKR",groupName:"storefront"},
  instagram:{value:"",groupName:"social"},facebook:{value:"",groupName:"social"},address:{value:"",groupName:"contact"}
 };
 for(const[key,item]of Object.entries(settings))await prisma.siteSetting.upsert({where:{key},create:{key,value:item.value,groupName:item.groupName},update:{value:item.value,groupName:item.groupName}});
 for(let i=0;i<categories.length;i++){const c=categories[i];await prisma.category.upsert({where:{slug:c.slug},create:{name:c.name,slug:c.slug,description:c.description,image:c.image,position:i,active:true},update:{name:c.name,description:c.description,image:c.image,position:i}});}
 const vehicleData=[
  ["Toyota",["Corolla","Yaris","Fortuner","Hilux Revo","Prado","Aqua","Vitz","Raize","Corolla Cross"]],
  ["Honda",["Civic","City","BR-V","HR-V","Vezel","Accord"]],
  ["Suzuki",["Alto","Cultus","Swift","Wagon R","Mehran","Every","APV","Bolan"]],
  ["Hyundai",["Tucson","Elantra","Sonata","Santa Fe"]],
  ["Kia",["Sportage","Sorento","Picanto","Stonic","Grand Carnival"]],
  ["MG",["HS","ZS","4 EV"]],
  ["Changan",["Alsvin","Oshan X7","Karvaan"]],
  ["Haval",["H6","Jolion","Tank 500"]],
  ["BYD",["Atto 3","Seal","Sealion 7","Shark"]],
  ["Jaecoo",["J5","J7"]],["Jetour",["Dashing","T2","X70 Plus"]],
  ["Chery",["Tiggo 7","Tiggo 8"]],["Deepal",["S05","S07","L07"]],
  ["DFSK",["Glory 580"]],["Proton",["Saga"]],["United",["Alpha","Bravo"]],
  ["BMW",["3 Series","5 Series","7 Series","X1","X5","X7"]],
  ["Audi",["A3","A4","A5","A6","e-tron GT"]],["Mercedes-Benz",["C-Class","E-Class","S-Class","GLC","GLE"]]
 ] as const;
 const modelIndex:Record<string,string>={};
 for(const[makeName,modelNames]of vehicleData){
  const makeSlug=slugify(makeName);
  const make=await prisma.vehicleMake.upsert({where:{slug:makeSlug},create:{name:makeName,slug:makeSlug},update:{name:makeName}});
  for(const modelName of modelNames){
   const modelSlug=slugify(modelName);
   const model=await prisma.vehicleModel.upsert({where:{makeId_slug:{makeId:make.id,slug:modelSlug}},create:{name:modelName,slug:modelSlug,makeId:make.id},update:{name:modelName}});
   modelIndex[makeName+"|"+modelName]=model.id;
   const start=makeName==="Honda"&&modelName==="Civic"?2016:makeName==="Toyota"&&modelName==="Corolla"?2014:2018;
   const years=Array.from({length:2026-start+1},(_,i)=>({modelId:model.id,year:start+i,variant:"Standard"}));
   await prisma.vehicleYear.createMany({data:years,skipDuplicates:true});
  }
 }
 const brandNames=["Toyota","Honda","Suzuki","Hyundai","Kia","MG","Changan","Haval","BYD","Jaecoo","Jetour","Chery","Deepal","Proton","DFSK","United","BMW","Audi","Mercedes-Benz"];
 for(const name of brandNames){const slug=slugify(name);await prisma.brand.upsert({where:{slug},create:{name,slug,active:true},update:{name}});}
 const collectionRows=[
  ["Floor protection","floor-protection","A fit-first range of vehicle floor mats.","9d-tpe-floor-mats",1],
  ["Trunk & boot liners","trunk-liners","Protection for your cargo area.","trunk-mats",2],
  ["Vehicle covers","vehicle-covers","Everyday protection for parked vehicles.","car-covers",3],
  ["Interior essentials","interior-essentials","Thoughtful accessories for the cabin.","interior-accessories",4],
  ["Commercial flooring","commercial-flooring","Hard-wearing surfaces for demanding spaces.","flooring",5]
 ] as const;
 for(const[name,slug,description,imageCategory,position]of collectionRows){
  const image=categories.find(c=>c.slug===imageCategory)?.image;
  await prisma.collection.upsert({where:{slug},create:{name,slug,description,image,position,active:true},update:{name,description,image,position}});
 }
 const productRecords:Record<string,any>={};
 for(const p of products){
  const category=await prisma.category.findUnique({where:{slug:p.categorySlug}});
  const product=await prisma.product.upsert({
   where:{slug:p.slug},
   create:{name:p.name,slug:p.slug,sku:"DRV-"+p.id.toUpperCase(),shortDescription:p.fit,description:p.description,price:p.price,compareAtPrice:p.oldPrice,stock:20,status:"ACTIVE",featured:true,badge:p.tag,material:p.material,categoryId:category?.id,images:{create:[{url:p.image,alt:p.name,position:0}]}},
   update:{name:p.name,description:p.description,shortDescription:p.fit,price:p.price,compareAtPrice:p.oldPrice,status:"ACTIVE",featured:true,categoryId:category?.id}
  });
  productRecords[p.slug]=product;
 }
 const collectionMembership=[
  ["floor-protection",["contour-9d-tpe-floor-mat-set","executive-carpet-floor-mat-set","all-weather-latex-floor-mat-set","universal-pvc-cabin-mat-set","signature-7d-luxury-mat-set"]],
  ["trunk-liners",["cargoguard-3d-trunk-liner"]],
  ["vehicle-covers",["premium-waterproof-car-cover"]],
  ["interior-essentials",["leather-cabin-seat-cover-set","leather-key-fob-cover","led-headlight-upgrade-bulbs","automotive-care-essentials-kit","hanging-cabin-fragrance"]],
  ["commercial-flooring",["textured-commercial-flooring-roll"]]
 ];
 for(const[collectionSlug,productSlugs]of collectionMembership){const collection=await prisma.collection.findUnique({where:{slug:collectionSlug}});if(!collection)continue;for(const productSlug of productSlugs){const p=productRecords[productSlug];if(p)await prisma.collectionProduct.upsert({where:{collectionId_productId:{collectionId:collection.id,productId:p.id}},create:{collectionId:collection.id,productId:p.id,position:0},update:{position:0}});}}
 const fitmentSpecs=[
  ["contour-9d-tpe-floor-mat-set","Honda","Civic",2022,2023,2024,2025,2026],
  ["executive-carpet-floor-mat-set","Toyota","Corolla",2018,2019,2020,2021,2022,2023,2024],
  ["cargoguard-3d-trunk-liner","Kia","Sportage",2022,2023,2024,2025]
 ] as const;
 for(const[productSlug,makeName,modelName,...years]of fitmentSpecs){const product=productRecords[productSlug];const modelId=modelIndex[makeName+"|"+modelName];if(!product||!modelId)continue;const records=years.map(year=>({productId:product.id,yearId:"",note:"Verify exact vehicle trim before purchase."}));for(let i=0;i<years.length;i++){const year=await prisma.vehicleYear.findFirst({where:{modelId,year:years[i],variant:"Standard"}});if(year)records[i].yearId=year.id;}await prisma.productFitment.createMany({data:records.filter(r=>r.yearId),skipDuplicates:true});}
 const sections=[
  ["hero","hero","Every journey deserves a better fit.","Precision-fit protection for everyday journeys.",1,{primaryCta:"Explore collection",secondaryCta:"Find your fit"}],
  ["categories","category-grid","Find your kind of protection.","Shop by purpose.",2,{limit:6}],
  ["featured","product-grid","Made to move. Made to last.","The community picks.",3,{limit:8}],
  ["fitment","vehicle-finder","Find the right fit for your car.","Make, model and year.",4,{}],
  ["comparison","comparison","Choose what feels right.","Different materials, different strengths.",5,{}]
 ] as const;
 for(const[sectionKey,sectionType,title,subtitle,position,content]of sections)await prisma.homepageSection.upsert({where:{sectionKey},create:{sectionKey,sectionType,title,subtitle,position,content,enabled:true},update:{title,subtitle,position,content}});
 const pages=[
  ["Our story","about","MOTORA is built around a simple belief: practical products deserve thoughtful design, dependable materials and a fit that feels right.",true],
  ["Contact","contact","Questions about a product, your vehicle or an order? Contact our support team.",true],
  ["Shipping information","shipping","Replace this starter content with your approved shipping policy.",false],
  ["Returns & refunds","returns","Replace this starter content with your approved returns and refunds policy.",false],
  ["Privacy policy","privacy","Replace this starter content with your approved privacy policy.",false],
  ["Terms & conditions","terms","Replace this starter content with your approved terms and conditions.",false]
 ] as const;
 for(const[title,slug,content,showInNavigation]of pages)await prisma.page.upsert({where:{slug},create:{title,slug,content,published:true,showInNavigation},update:{title,content,published:true,showInNavigation}});
 const faqs=[
  ["How do I find the right mat for my vehicle?","Use the vehicle finder to choose your make, model and year. Contact our fitment team if your exact trim is not listed.","Fitment",1],
  ["Are TPE mats waterproof?","TPE liners are designed for water resistance and raised-edge spill containment. Check the specifications on the product page.","Materials",2],
  ["Do you deliver across Pakistan?","Nationwide delivery options and charges are confirmed when your order is placed.","Delivery",3],
  ["Can I request a custom fit?","Send your make, model, year and variant to our support team for a fitment check.","Fitment",4],
  ["How do I request a return?","Contact customer care with your order number and product condition. The team will confirm eligibility and next steps.","Returns",5]
 ] as const;
 for(const[question,answer,category,position]of faqs){const found=await prisma.faq.findFirst({where:{question}});if(!found)await prisma.faq.create({data:{question,answer,category,position,published:true}});}
 console.log("MOTORA database seed completed.");
}
main().catch(error=>{console.error(error);process.exit(1);}).finally(async()=>prisma.$disconnect());