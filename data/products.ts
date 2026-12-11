import { getCategoryBySlug } from './categories'

export interface Product {
  id: string
  name: string
  slug: string
  categorySlug: string
  shortDescription: string
  overview: string
  image: string
  images: string[]
  form: string
  packSize: string
  composition: string
  manufacturer: string
  availability: string
  registrationStatus: string
  benefits?: string[]
  indications?: string[]
  sideEffects?: string[]
  precautions?: string[]
  dosage?: string
  howItWorks?: string
  seoTitle: string
  seoDescription: string
  price: string
}

const manufacturerNote = 'To be confirmed from approved product documents'

const medicineImages = {
  'rejuliv-140': ['/medicine/rejuliv-140.jpg', '/medicine/rejuliv-140-2.jpg', '/medicine/rejuliv-140-3.jpg'],
  'hisberry-d': ['/medicine/hisberry-d.jpg', '/medicine/hisberry-d-2.jpg', '/medicine/hisberry-d-3.jpg'],
  veratrol: ['/medicine/veratrol.jpg', '/medicine/veratrol-2.jpg', '/medicine/veratrol-3.jpg'],
  'super-mv': ['/medicine/super-mv.jpg', '/medicine/super-mv-2.jpg'],
  'boostup-c': ['/medicine/boostup-c.jpg', '/medicine/boostup-c-2.jpg', '/medicine/boostup-c-3.jpg'],
  'max-plate': ['/medicine/mixplate.jpg', '/medicine/mixplate-2.jpg'],
  digiflora: ['/medicine/digiflora.jpg', '/medicine/digiflora-2.jpg'],
  'rg-grow': ['/medicine/rg-glow.jpg', '/medicine/rg-glow-2.jpg'],
  pregnafert: ['/medicine/pregnafert.jpg', '/medicine/pregnafert-2.jpg'],
  spermogain: ['/medicine/spermogain.jpg', '/medicine/spermogain-2.jpg'],
  'emfoli-dha': ['/medicine/emfoli-dha.jpg', '/medicine/emfoli-dha-1.jpg']
} as const

export const products: Product[] = [
  {
    id: 'mq10-plus',
    name: 'MQ10 Plus',
    slug: 'mq10-plus',
    categorySlug: 'medicine',
    shortDescription: 'CoQ10, L-Carnitine, and antioxidant micronutrient capsules for cellular energy and male reproductive health support.',
    overview: 'MQ10 Plus is a multinutrient antioxidant formulation designed to support mitochondrial energy production, cellular protection, and male reproductive health. It may also be used as nutritional support for cardiovascular and musculoskeletal health; benefits vary by individual and clinical evidence for the complete formulation is limited.',
    image: '/medicine/mq10-plus.jpg',
    images: ['/medicine/mq10-plus.jpg'],
    form: 'Capsule',
    packSize: 'Box of 3 x 10 capsules',
    composition: 'Co-Enzyme Q10 100 mg, L-Carnitine 500 mg, Lycopene 2.5 mg, Vitamin E 10 mg, Natural Wheat Germ Oil, Vitamin D3 400 I.U. (10 mcg), Zinc Sulphate 7 mg, Folic Acid 267 mcg, L-Arginine 10 mg, Astaxanthin 8 mg, Sodium Selenate 60 mcg, Vitamin B12 1 mcg, and Vitamin B6 2 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Supports sperm motility, concentration, and male-factor fertility management.',
      'Provides antioxidant support and nutrients involved in cellular energy metabolism.',
      'Supports mitochondrial energy production; potential cardiovascular benefits are condition-specific and evidence varies.',
      'Supports muscle energy metabolism and antioxidant defense as part of nutritional care.',
      'May support muscle strength and recovery during sarcopenia, post-fracture recovery, and rehabilitation.'
    ],
    indications: [
      'Nutritional adjunct for male-factor infertility associated with reduced sperm motility or suboptimal semen parameters.',
      'Oligoasthenozoospermia as adjunctive nutritional support.',
      'Cardiovascular risk or heart disease only as part of clinician-directed care; evidence varies.',
      'Chronic fatigue and low energy.',
      'Osteoarthritis, osteoporosis, and post-surgical recovery as nutritional support.',
      'Sarcopenia and age-related muscle loss.',
      'Nutritional support for active lifestyles and sports.'
    ],
    sideEffects: ['Mild gastrointestinal discomfort', 'Nausea', 'Diarrhea'],
    precautions: [
      'Avoid use if allergic to any ingredient.',
      'Pregnant or lactating individuals should use only under medical advice; this product is primarily intended for adult nutritional support.',
      'Consult a physician before use with anticoagulants such as warfarin, antihypertensives, or other regular medications.'
    ],
    dosage: 'Usually 1 capsule daily after meals or as directed by a dietician or physician.',
    howItWorks: 'Coenzyme Q10 supports electron transport in the mitochondrial respiratory chain and ATP production. L-Carnitine transports long-chain fatty acids into mitochondria for beta-oxidation. Lycopene, astaxanthin, and Vitamin E provide antioxidant support. Zinc and selenium contribute to normal reproductive function and antioxidant enzyme activity; folic acid and Vitamins B6 and B12 support DNA synthesis and homocysteine metabolism. Together these nutrients may support sperm motility, cellular energy metabolism, and reproductive health. Individual response varies, and benefits of the complete formulation are not guaranteed.',
    seoTitle: 'MQ10 Plus Capsules | AJ Trade Link',
    seoDescription: 'MQ10 Plus CoQ10 and L-Carnitine antioxidant capsule product information from AJ Trade Link.',
    price: 'NPR 55 / Capsule'
  },
  {
    id: 'd-surge-2k',
    name: 'D-Surge 2K',
    slug: 'd-surge-2k',
    categorySlug: 'medicine',
    shortDescription: 'Vitamin D3 2000 IU softgel capsules for vitamin D and bone health support.',
    overview: 'D-Surge 2K provides Vitamin D3 (cholecalciferol) 2000 IU, equivalent to 50 micrograms, for prevention and correction of inadequate Vitamin D levels and support for bone, muscle, and immune function.',
    image: '/medicine/d-surge-2k.jpg',
    images: ['/medicine/d-surge-2k.jpg','/medicine/d-surge-2k-2.jpg'],
    form: 'Softgel Capsule',
    packSize: 'Box of 10 x 1 x 10 softgel capsules',
    composition: 'Vitamin D3 (Cholecalciferol) 2000 IU (50 mcg).',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Enhances calcium and phosphorus absorption.',
      'Supports bone density and skeletal strength.',
      'Helps maintain normal muscle strength and function.',
      'Supports immune system health.',
      'Helps correct inadequate Vitamin D levels.'
    ],
    indications: [
      'Vitamin D insufficiency in adults and prevention of deficiency.',
      'Supportive therapy in osteoporosis and osteopenia.',
      'Increased fracture risk associated with poor bone health.',
      'Increased risk of Vitamin D deficiency due to inadequate sunlight or dietary intake.'
    ],
    precautions: [
      'Avoid use in patients with hypercalcemia.',
      'Use cautiously in patients with renal impairment or hyperparathyroidism.',
      'Avoid excessive intake of additional Vitamin D supplements.',
      'Pregnant and lactating women should use under medical supervision.'
    ],
    dosage: 'One capsule orally once daily with food or shortly after a meal, or as directed by a healthcare professional or dietician.',
    howItWorks: 'Cholecalciferol (Vitamin D3) is converted in the liver to 25-hydroxyvitamin D and then activated in the kidneys to calcitriol. Calcitriol binds to Vitamin D receptors and supports intestinal absorption of calcium and phosphorus, renal calcium reabsorption, bone mineralization, and calcium homeostasis. It helps maintain healthy bones, teeth, and normal muscle function.',
    seoTitle: 'D-Surge 2K Vitamin D3 Softgel Capsules | AJ Trade Link',
    seoDescription: 'D-Surge 2K Vitamin D3 2000 IU softgel capsule product information from AJ Trade Link.',
    price: 'NPR 28.80 / Capsule'
  },
  {
    id: 'rejuliv-140',
    name: 'REJULIV-140',
    slug: 'rejuliv-140',
    categorySlug: 'medicine',
    shortDescription: 'Liver protective supplement with Silymarin 140 mg from Milk Thistle Extract for professional inquiries.',
    overview:
      'REJULIV-140 is a hepatoprotective tablet designed to support liver health by protecting liver cells from toxins, promoting liver cell regeneration, and supporting recovery in conditions like fatty liver disease, hepatitis, and cirrhosis.',
    image: medicineImages['rejuliv-140'][0],
    images: [...medicineImages['rejuliv-140']],
    form: 'Tablet',
    packSize: 'Alu-Alu packing, Box of 10 x 1 x 10 tablets',
    composition: 'Silymarin, L- Ornithine & B- Complex Tablet',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Helps shield liver cells from free radicals, toxins, and alcohol-induced damage.',
      'Supports repair and regeneration of damaged liver tissue.',
      'Supports recovery in liver conditions such as fatty liver disease, hepatitis, and cirrhosis.',
      'Promotes the natural cleansing processes of the liver and improves overall liver function.'
    ],
    indications: [
      'Liver protection and antioxidant support.',
      'Recovery support for impaired liver cells.',
      'Protects liver from toxins and pathogens.',
      'Support for liver cell regeneration, appetite, and weight gain.'
    ],
    sideEffects: ['Nausea', 'Bloating', 'Diarrhea', 'Headache', 'Itching or rash', 'Weakness'],
    precautions: [
      'Avoid use in patients sensitive to plants in the Asteraceae family.',
      'Not recommended during pregnancy because safety has not been proven and there may be possible risk to the baby.',
      'Take exactly as recommended by a doctor or dietitian.'
    ],
    dosage: 'Take as recommended by a healthcare professional.',
    howItWorks:
      'REJULIV-140 helps the liver stay healthy by fighting harmful substances, strengthening natural liver defenses, keeping liver cells stable, and supporting the liver healing process.',
    seoTitle: 'REJULIV-140 Tablet | AJ Trade Link',
    seoDescription: 'REJULIV-140 tablet product information from AJ Trade Link for professional inquiries.',
    price: "NPR 37.60 / Tab"
  },
  {
    id: 'hisberry-d',
    name: 'HISBERRY-D',
    slug: 'hisberry-d',
    categorySlug: 'gynaecology',
    shortDescription: 'Cranberry extract, D-Mannose, and Hibiscus tablet for urinary tract health support.',
    overview:
      'HISBERRY-D is a dietary health supplement designed to support urinary tract health. It combines cranberry extract, D-Mannose, and hibiscus to help support bladder wellness and reduce recurrence of urinary tract concerns.',
    image: medicineImages['hisberry-d'][0],
    images: [...medicineImages['hisberry-d']],
    form: 'Tablet',
    packSize: 'Alu-Alu, Box of 10 x 1 x 10 tablets',
    composition: 'Cranberry extract 425 mg, D-Mannose 600 mg, and Hibiscus 100 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Helps prevent harmful bacteria such as E. coli from attaching to the urinary bladder wall.',
      'Supports reduced recurrence in people with frequent urinary tract infections.',
      'Provides antioxidant and natural cleansing support for bladder and kidney function.'
    ],
    indications: [
      'Prophylaxis in recurrent UTI.',
      'Support in acute UTI care.',
      'Reduction of recurrent symptomatic cystitis.',
      'Adjunct support with antibiotics when advised.',
      'Dysuria associated with urinary irritation.',
      'Supportive kidney stone management by promoting fluid drainage.'
    ],
    sideEffects: ['Gastrointestinal distress', 'Diarrhea', 'Rare allergic reaction', 'Frequent urination'],
    precautions: ['Stay well hydrated.', 'Take after meals.', 'Do not double dose.'],
    dosage: 'Usually 1 tablet daily after meals or as directed by a healthcare professional.',
    howItWorks:
      'HISBERRY-D works mainly through an anti-adhesion mechanism, helping prevent bacteria from attaching to the urinary tract and supporting their natural removal through urine.',
    seoTitle: 'HISBERRY-D Tablet | AJ Trade Link',
    seoDescription: 'HISBERRY-D tablet product information from AJ Trade Link for professional inquiries.',
    price: "NPR 28 / Tab"
  },
  {
    id: 'veratrol',
    name: 'VERATROL',
    slug: 'veratrol',
    categorySlug: 'cardiology',
    shortDescription: 'Resveratrol-based antioxidant softgel capsule for heart health and wellness support.',
    overview:
      'VERATROL is a resveratrol-based antioxidant softgel capsule with nutrients that support heart health, anti-ageing support, immunity, energy, and overall wellness.',
    image: medicineImages.veratrol[0],
    images: [...medicineImages.veratrol],
    form: 'Softgel Capsule',
    packSize: 'Box of 10 x 1 x 10 softgel capsules',
    composition:
      'Alpha Lipoic Acid 50 mg, Resveratrol 30% 5 mg, Grape Seed Extract 50 mg, Omega 3 Fatty Acids 300 mg, equivalent DHA 60 mg and EPA 90 mg, Zinc Sulphate Mono 12 mg, Chromium Picolinate 200 mcg, Sodium Selenate 70 mcg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Helps protect body cells from free radical damage and oxidative stress.',
      'Supports heart health and may improve cardiovascular function.',
      'May help maintain healthy cholesterol levels, increase HDL, reduce triglycerides, and support blood glucose regulation.',
      'May help reduce oxidative stress and support brain health.',
      'Supports energy, vitality, and overall wellness while reducing fatigue.'
    ],
    indications: [
      'Antioxidant and anti-ageing support.',
      'Supportive therapy in diabetes, high cholesterol, hypertension, and lifestyle disorders.',
      'Diabetic neuropathy and metabolic support.',
      'Energy, weakness, and fatigue management.',
      'General wellness and recovery support.'
    ],
    sideEffects: ['Nausea or stomach discomfort', 'Gastric irritation or acidity', 'Loose stool or diarrhea', 'Headache or dizziness', 'Rare mild allergic reaction or skin rash'],
    precautions: [
      'Take after meals to reduce gastric discomfort.',
      'Use cautiously in patients taking blood thinners or anticoagulants.',
      'Diabetic patients should monitor blood sugar regularly.',
      'Use during pregnancy or breastfeeding only on medical advice.',
      'Avoid exceeding the recommended dose.',
      'Store in a cool, dry place away from direct sunlight.'
    ],
    dosage: '1 softgel capsule once daily with water after meals or as directed by a healthcare professional.',
    howItWorks:
      'VERATROL supports antioxidant defense, cellular energy, glucose metabolism, and cardiovascular, neurological, and immune function by helping reduce oxidative stress.',
    seoTitle: 'VERATROL Softgel Capsule | AJ Trade Link',
    seoDescription: 'VERATROL softgel capsule product information from AJ Trade Link for professional inquiries.',
    price: "NPR 31.84 / Capsule"
  },
  {
    id: 'super-mv',
    name: 'SUPER MV',
    slug: 'super-mv',
    categorySlug: 'medicine',
    shortDescription: 'Multivitamin and multimineral tablet for daily nutritional and wellness support.',
    overview: 'SUPER MV is a daily nutritional and wellness supplement used to support overall health, energy, and vitality.',
    image: medicineImages['super-mv'][0],
    images: [...medicineImages['super-mv']],
    form: 'Tablet',
    packSize: 'Alu-Alu, Box of 10 x 1 x 10 tablets',
    composition:
      '',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Supports energy and stamina by supporting metabolism and reducing fatigue.',
      'Strengthens immunity with essential vitamins, minerals, zinc, and antioxidants.',
      'Helps prevent nutritional deficiencies.',
      'Supports recovery during weakness, illness, stress, or fatigue.',
      'Supports overall wellness and vitality in busy lifestyles or poor dietary intake.'
    ],
    indications: ['General weakness and tiredness.', 'Elderly nutritional support.', 'Low immunity and fatigue.', 'Recovery after illness.', 'Poor appetite or inadequate diet.'],
    sideEffects: ['Nausea', 'Mild stomach upset', 'Constipation or diarrhea', 'Metallic taste', 'Dark stool if iron is present'],
    precautions: [
      'Take after food to reduce stomach upset or nausea.',
      'Avoid taking multiple vitamin supplements together to prevent overdose of vitamins or minerals.',
      'Drink enough water while using the supplement.',
      'Keep out of reach of children, especially if the product contains iron.',
      'Use cautiously during pregnancy or breastfeeding and only in recommended doses.'
    ],
    dosage: '1 tablet once daily after meals or as directed by a healthcare professional.',
    howItWorks:
      'SUPER MV replenishes essential micronutrients, supports energy metabolism, improves immune and antioxidant defense, and supports normal physiological and cellular function.',
    seoTitle: 'SUPER MV Tablet | AJ Trade Link',
    seoDescription: 'SUPER MV tablet product information from AJ Trade Link for professional inquiries.',
    price: "NPR 24 / Tab"
  },
  {
    id: 'boostup-c',
    name: 'BOOSTUP-C',
    slug: 'boostup-c',
    categorySlug: 'medicine',
    shortDescription: 'Vitamin C, Vitamin D3, and Zinc chewable tablet for immunity and recovery support.',
    overview:
      'BOOSTUP-C combines Vitamin C, Vitamin D3, and Zinc Sulphate to help strengthen immunity, support recovery from illness, and prevent nutritional deficiencies.',
    image: medicineImages['boostup-c'][0],
    images: [...medicineImages['boostup-c']],
    form: 'Chewable Tablet',
    packSize: '1 x 30 chewable tablets per pot',
    composition: 'Vitamin C as Ascorbic Acid 500 mg, Vitamin D3 1000 I.U., and Zinc Sulphate 27.5 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Helps support and strengthen the immune system.',
      'Assists faster recovery during weakness, seasonal illness, or infections.',
      'Provides antioxidant protection against free radicals and oxidative stress.',
      'Helps improve calcium absorption and maintain bone strength.',
      'Useful during nutritional deficiency, low immunity, stress, or recovery periods.'
    ],
    indications: [
      'Mineral and antioxidant support.',
      'Supportive care during common cold and flu-like conditions.',
      'Recovery phase after illness, fever, surgery, or infection.',
      'Wound healing and tissue repair support.',
      'Reduction of oxidative stress.'
    ],
    sideEffects: ['Nausea or vomiting', 'Stomach upset or abdominal discomfort', 'Acidity or heartburn', 'Diarrhea or constipation', 'Metallic taste commonly due to zinc', 'Loss of appetite'],
    precautions: [
      'Take after food to reduce stomach irritation.',
      'Do not exceed the recommended dose.',
      'Use cautiously in patients with kidney disease, kidney stones, high calcium levels, or liver disorders.',
      'Maintain proper gap with antibiotics if advised.',
      'Use during pregnancy or breastfeeding under medical guidance.',
      'Store in a cool, dry place away from direct sunlight.',
      'Keep out of reach of children.'
    ],
    dosage: 'Usually 1 chewable tablet once daily after meals or as directed by a healthcare professional.',
    howItWorks:
      'BOOSTUP-C helps improve nutritional deficiency, strengthen immunity, support recovery from illness, reduce weakness and fatigue, and promote general wellness. As a chewable tablet, it is easy to take and absorb.',
    seoTitle: 'BOOSTUP-C Tablet | AJ Trade Link',
    seoDescription: 'BOOSTUP-C tablet product information from AJ Trade Link for professional inquiries.',
    price: "NPR 22.66 / Tab"
  },
  {
    id: 'max-plate',
    name: 'MAX PLATE',
    slug: 'max-plate',
    categorySlug: 'oncology',
    shortDescription: 'Carica Papaya Leaf Extract tablet for platelet and immune support.',
    overview:
      'MAX PLATE contains Carica Papaya leaf extract and is used as supportive care for healthy platelet count and immune function, including dengue-related thrombocytopenia support.',
    image: medicineImages['max-plate'][0],
    images: [...medicineImages['max-plate']],
    form: 'Tablet',
    packSize: 'Blister packing, Box of 10 x 1 x 15 tablets',
    composition: 'Carica Papaya Leaf Extract 1100 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Helps support healthy platelet count.',
      'Commonly used as supportive care in dengue-related thrombocytopenia.',
      'Supports blood cell production and immune function.',
      'May help reduce recovery time in low platelet-associated conditions.',
      'Supports thrombocyte levels in post-chemotherapy patients.'
    ],
    indications: ['Thrombocytopenia associated with dengue, chikungunya, malaria, and chemotherapy.'],
    sideEffects: ['Nausea', 'Stomach discomfort or abdominal pain', 'Diarrhea or loose stool', 'Vomiting', 'Bitter taste', 'Loss of appetite', 'Rare mild skin rash or allergy'],
    precautions: [
      'Take after food to reduce gastric discomfort.',
      'Use under medical supervision in dengue or severe thrombocytopenia.',
      'Maintain adequate hydration during illness.',
      'Use during pregnancy or breastfeeding only if advised by a healthcare professional.',
      'Keep out of reach of children.',
      'Seek immediate medical attention for bleeding tendency, severe abdominal pain, persistent vomiting, breathing difficulty, dizziness, black stool, or signs of severe dengue.'
    ],
    dosage: 'Usually 1 tablet three times daily for at least 5 days after meals, or as directed by a healthcare professional.',
    howItWorks:
      'Carica Papaya leaf extract helps stimulate bone marrow activity and megakaryocytes to enhance platelet production. Its natural antioxidants and flavonoids help protect platelets from damage and support immune function, thereby assisting recovery in dengue and other thrombocytopenic conditions.',
    seoTitle: 'MAX PLATE Tablet | AJ Trade Link',
    seoDescription: 'MAX PLATE tablet product information from AJ Trade Link for professional inquiries.',
    price: "NPR 39.46 / Tab"
  },
  {
    id: 'digiflora',
    name: 'Digiflora',
    slug: 'digiflora',
    categorySlug: 'gynaecology',
    shortDescription: 'Prebiotic and probiotic capsule for gut flora and digestive health support.',
    overview:
      'Digiflora combines probiotics and prebiotics to support gut health and restore the natural balance of gut flora that may be disrupted by poor diet, stress, or antibiotic use.',
    image: medicineImages.digiflora[0],
    images: [...medicineImages.digiflora],
    form: 'Pre and Probiotic Capsule',
    packSize: 'Alu-Alu, Box of 10 x 10 capsules',
    composition:
      '',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Helps maintain healthy gut flora and good bacteria balance.',
      'Supports digestion and nutrient absorption.',
      'Helps reduce bloating, gas, and stomach discomfort.',
      'Helpful in indigestion and irritable bowel syndrome-like symptoms.',
      'Supports pH balance and vaginal yeast or bacterial vaginosis support.',
      'May help prevent or reduce antibiotic-associated diarrhea.',
      'Supports gut immunity.'
    ],
    indications: ['Antibiotic-associated diarrhea.', 'Loose motion or traveller’s diarrhea.', 'Improved immunity.', 'Vaginal yeast infection.', 'H. pylori infection support.', 'Cancer chemotherapy support.'],
    sideEffects: ['Bloating', 'Mild stomach cramps', 'Loose motion or mild diarrhea', 'Nausea or upset stomach', 'Occasional headache', 'Allergy'],
    precautions: [
      'Take exactly as advised by a healthcare professional.',
      'Usually better taken after meals to reduce stomach discomfort.',
      'Drink enough water during use.',
      'Check ingredients if allergic to milk, soy, yeast, or lactose.',
      'Pregnant or breastfeeding women should consult a healthcare professional before regular use.'
    ],
    dosage: 'Usually 1 capsule once or twice daily after meals with water, or as directed by a healthcare professional.',
    howItWorks:
      'Digiflora supplies beneficial probiotic bacteria to the intestine and supports their growth with prebiotics. This helps restore gut bacteria balance, suppress harmful microorganisms, improve digestion, enhance nutrient absorption, and support bowel function and gut immunity.',
    seoTitle: 'Digiflora Pre and Probiotic Capsule | AJ Trade Link',
    seoDescription: 'Digiflora pre and probiotic capsule product information from AJ Trade Link for professional inquiries.',
    price: "NPR 24 / Tab"
  },
  {
    id: 'rg-grow',
    name: 'RG-GROW',
    slug: 'rg-grow',
    categorySlug: 'gynaecology',
    shortDescription: 'Nutritional supplement sachet with L-Arginine, DHA, grape seed extract, Vitamin B6, and Folic Acid for pregnancy nutrition support.',
    overview:
      'RG-GROW Sachet is a nutritional supplement sachet containing L-Arginine, DHA, Proanthocyanidin (Grape Seed Extract), Vitamin B6, and Folic Acid. It is commonly used to support pregnancy nutrition, improve blood circulation, and promote proper fetal growth and development.',
    image: medicineImages['rg-grow'][0],
    images: [...medicineImages['rg-grow']],
    form: 'Sachet',
    packSize: 'Box containing 10 sachets, with 10 gm granules in each sachet.',
    composition:
      'L-Arginine 3 gm, DHA 20% 200 mg, Proanthocyanidin 75 mg (Grape Seed Extract), Vitamin B6 2 mg, and Folic Acid 200 mcg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Improves blood circulation and placental blood flow through L-Arginine, which helps nitric oxide production and blood vessel relaxation.',
      'Supports fetal growth and development, especially brain and eye development, through DHA and folic acid.',
      'Helps support pregnancy nutrition in cases of weakness, poor fetal growth, or increased nutritional demand.',
      'Provides antioxidant protection from grape seed extract (Proanthocyanidin), helping reduce oxidative stress and support vascular health.',
      'Supports heart and cardiovascular health by improving circulation and endothelial function.',
      'Helps reduce fatigue and improve energy metabolism through Vitamin B6.',
      'Supports red blood cell formation and prevention of folate deficiency with folic acid and Vitamin B6.',
      'May help improve immunity, tissue repair, and overall maternal wellness.'
    ],
    indications: [
      'Pregnancy nutritional deficiency support.',
      'Intrauterine Growth Restriction (IUGR) or poor fetal growth.',
      'Pregnancy-induced hypertension and pre-eclampsia support.',
      'Oligohydramnios or low amniotic fluid support.',
      'Improvement of placental and uterine blood circulation.',
      'Fetal brain, eye, and neural development support.',
      'Prevention of folate deficiency during pregnancy.',
      'Maternal weakness, fatigue, and poor nutrition.',
      'Antioxidant and vascular support in high-risk pregnancy.',
      'Support in recurrent miscarriage risk related to poor placental circulation under medical supervision.'
    ],
    sideEffects: [
      'Nausea or vomiting',
      'Gastric irritation, bloating, or stomach discomfort',
      'Diarrhea or loose stool',
      'Headache',
      'Dizziness or light-headedness',
      'Fishy burps or aftertaste due to DHA',
      'Mild fall in blood pressure because of L-Arginine',
      'Rare allergic reaction such as rash, itching, or swelling'
    ],
    precautions: [
      'Use only as prescribed by a healthcare professional, especially during pregnancy.',
      'Avoid self-medication in high-risk pregnancy conditions.',
      'Inform the doctor if you have low blood pressure, kidney or liver disease, asthma, bleeding disorders, or herpes infection.',
      'Use cautiously with blood pressure medicines, blood thinners, or other supplements.',
      'Do not exceed the recommended dose.',
      'Seek immediate medical attention if severe allergy, persistent vomiting, severe dizziness, or breathing difficulty occurs.',
      'Store in a cool and dry place away from direct sunlight.'
    ],
    dosage: 'Recommended dose is 1 sachet daily after food, mixed with water or milk before consumption, or as advised by a healthcare professional.',
    howItWorks:
      'RG-GROW Sachet works by improving blood circulation, supplying essential nutrients, and protecting cells from oxidative stress during pregnancy and nutritional deficiency states. L-Arginine converts into nitric oxide, which relaxes and widens blood vessels and improves uterine and placental blood flow for better oxygen and nutrient supply to the fetus. DHA becomes part of fetal brain and retinal cell membranes, supporting brain, nerve, and eye development. Proanthocyanidin from grape seed extract acts as an antioxidant that protects blood vessels and placental cells from oxidative damage and improves vascular function. Vitamin B6 supports protein metabolism, nerve function, and red blood cell formation, helping reduce weakness and fatigue. Folic Acid supports DNA synthesis and cell division, fetal growth, and neural tube development. Overall, RG-GROW helps enhance placental circulation, fetal nourishment, antioxidant protection, and maternal nutritional support.',
    seoTitle: 'RG-GROW Sachet | AJ Trade Link',
    seoDescription: 'RG-GROW sachet with L-Arginine, DHA, grape seed extract, Vitamin B6, and Folic Acid for pregnancy nutrition support from AJ Trade Link.',
    price: "NPR 83.20 / Sachet"
  },
  {
    id: 'pregnafert',
    name: 'Pregnafert',
    slug: 'pregnafert',
    categorySlug: 'gynaecology',
    shortDescription: 'Prenatal nutritional and fertility support tablet with NAC, Myo-Inositol, L-Methylfolate, L-Arginine, vitamins, and minerals.',
    overview:
      'Pregnafert Tablet is a prenatal nutritional and fertility support supplement containing N-Acetylcysteine (NAC), Myo-Inositol, L-Methylfolate, L-Arginine, Vitamin E, Vitamin D, Calcium, multivitamins, and minerals. It is mainly used to support fertility, healthy pregnancy, maternal nutrition, and fetal development.',
    image: medicineImages.pregnafert[0],
    images: [...medicineImages.pregnafert],
    form: 'Tablet',
    packSize: 'Alu-Alu packing, Box of 3 strips x 10 tablets (30 tablets)',
    composition:
      'N-Acetylcysteine 250 mg, Myo-Inositol 500 mg, L-Arginine 100 mg, Vitamin E 4 mg, L-Methylfolate 400 mcg, Biotin 150 mcg, Vitamin D3 400 I.U. 10 mcg, Vitamin B12 0.9 mcg, Vitamin B6 2 mg, Vitamin B1 1.1 mg, Vitamin B2 1.4 mg, Calcium Citrate 500 mg, Zinc Sulphate 7.5 mg, Magnesium Oxide 150 mg, Niacinamide 15 mg, Cupric Sulphate 1000 mcg, Manganese Sulphate 2 mg, Sodium Selenate 55 mcg, Sodium Iodide 150 mcg, and Ferrous Fumarate 17 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Supports healthy ovulation and fertility through Myo-Inositol, which helps improve insulin sensitivity and ovarian function.',
      'Improves blood circulation and uteroplacental blood flow through L-Arginine by increasing nitric oxide production and vasodilation.',
      'Provides antioxidant protection with N-Acetylcysteine (NAC) and Vitamin E, helping reduce oxidative stress and support egg and fetal cell health.',
      'Supports fetal neural and cellular development through L-Methylfolate, the active form of folic acid required for DNA synthesis and neural tube formation.',
      'Enhances immune, bone, and maternal health with Vitamin D and Calcium.',
      'Helps improve implantation and placental function by supporting vascular and cellular health.',
      'Helps correct prenatal vitamin and mineral deficiencies during pregnancy.',
      'Supports healthy fetal growth, maternal energy metabolism, and overall pregnancy wellness through essential multivitamins and minerals.'
    ],
    indications: [
      'Fertility and conception support.',
      'Support in PCOS-related ovulatory dysfunction.',
      'Preconception nutritional supplementation.',
      'Pregnancy nutritional deficiency management.',
      'Support in recurrent pregnancy loss associated with oxidative stress or poor nutritional status.',
      'Support for healthy implantation and placental circulation.',
      'Fetal neural and brain development support.',
      'Antioxidant support during pregnancy.',
      'Maternal weakness, fatigue, and micronutrient deficiency.',
      'Support in high-risk pregnancy under medical supervision.'
    ],
    sideEffects: [
      'Nausea, vomiting, or gastric discomfort',
      'Bloating or diarrhea',
      'Headache or dizziness',
      'Mild low blood pressure due to L-Arginine',
      'Rare allergic reactions such as rash or itching'
    ],
    precautions: [
      'Use under medical supervision during pregnancy.',
      'Use cautiously in patients with kidney disease, liver disease, or low blood pressure.',
      'Inform the doctor about all medicines and supplements being used.',
      'Do not exceed the recommended dose.',
      'Stop use and seek medical advice if severe allergy or persistent side effects occur.'
    ],
    dosage: 'Recommended dose is 1 tablet twice daily after meals, administered orally with water, or as directed by a healthcare professional.',
    howItWorks:
      'Pregnafert works through combined antioxidant, vasodilatory, and nutritional mechanisms to support fertility, placental function, and healthy fetal development. N-Acetylcysteine (NAC) replenishes glutathione and reduces oxidative stress, protecting reproductive and placental cells. Myo-Inositol improves insulin signaling and ovarian function, supporting ovulation and reproductive health. L-Arginine increases nitric oxide synthesis, causing vasodilation and improving uteroplacental blood circulation. L-Methylfolate supports DNA synthesis, cell division, and fetal neural development. Vitamin E acts as an antioxidant protecting cell membranes from oxidative damage. Vitamin D, Calcium, and prenatal vitamins and minerals support maternal metabolism, immunity, bone health, and overall pregnancy wellness. Overall, Pregnafert supports fertility, implantation, placental circulation, antioxidant defense, and fetal development.',
    seoTitle: 'Pregnafert Tablet | AJ Trade Link',
    seoDescription: 'Pregnafert tablet with NAC, Myo-Inositol, L-Methylfolate, L-Arginine, vitamins, and minerals for fertility and prenatal nutrition support from AJ Trade Link.',
    price: "NPR 40 / Tab"
  },
  {
    id: 'spermogain',
    name: 'Spermogain',
    slug: 'spermogain',
    categorySlug: 'urology',
    shortDescription: 'Male fertility and antioxidant support capsule for sperm count, motility, semen quality, and reproductive health.',
    overview:
      'Spermogain Capsule is a male fertility and antioxidant support supplement formulated with Coenzyme Q10 (CoQ10), L-Carnitine, Lycopene, L-Arginine, Astaxanthin, Zinc, Selenium, Folic Acid, Vitamin E, Vitamin D3, Vitamin B6, and Vitamin B12. It is mainly used to support sperm quality, sperm count, motility, and overall male reproductive health.',
    image: medicineImages.spermogain[0],
    images: [...medicineImages.spermogain],
    form: 'Capsule',
    packSize: 'Alu-Alu packing, Box of 3 strips x 10 capsules (30 capsules)',
    composition:
      'Co-Enzyme Q10 100 mg, L-Carnitine 500 mg, Lycopene 2.5 mg, Vitamin E 10 mg, Natural Wheat Germ Oil, Vitamin D3 400 I.U. 10 mcg, Zinc Sulphate 7 mg, Folic Acid 267 mcg, L-Arginine 10 mg, Astaxanthin 8 mg, Sodium Selenate 60 mcg, Vitamin B12 1 mcg, and Vitamin B6 2 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Improves sperm count, motility, and overall semen quality.',
      'Enhances sperm energy production and function through Coenzyme Q10 and L-Carnitine.',
      'Reduces oxidative stress and protects sperm DNA from damage with antioxidants such as Lycopene, Astaxanthin, Vitamin E, and Selenium.',
      'Supports testosterone production and normal spermatogenesis with Zinc and Vitamin D3.',
      'Improves sperm membrane integrity and reproductive cell health.',
      'Supports DNA synthesis and sperm formation with Folic Acid, Vitamin B12, and Vitamin B6.',
      'Enhances blood flow and reproductive function through L-Arginine.',
      'Overall supports male fertility and conception potential.'
    ],
    indications: [
      'Male infertility associated with low sperm count or oligospermia.',
      'Poor sperm motility or asthenozoospermia.',
      'Abnormal sperm morphology or teratozoospermia.',
      'Oxidative stress-related male infertility.',
      'Idiopathic male infertility with unknown cause.',
      'Subfertility in couples planning conception.',
      'Support during assisted reproductive techniques such as IUI or IVF.',
      'Nutritional deficiency-related impaired spermatogenesis.',
      'Post-infection or lifestyle-related decline in semen quality, including smoking, stress, alcohol, or similar factors.'
    ],
    sideEffects: [
      'Nausea or gastric discomfort',
      'Abdominal bloating or indigestion',
      'Diarrhea or loose stools',
      'Headache or mild dizziness'
    ],
    precautions: [
      'Use under medical supervision during male infertility treatment.',
      'Use cautiously in patients with kidney disorders or liver disorders.',
      'Avoid or use carefully in patients taking anticoagulants or antihypertensive medications.',
      'Do not exceed the recommended dose to avoid vitamin or mineral excess.',
      'Inform the doctor about all ongoing medications and supplements.',
      'Discontinue use and seek medical advice if severe allergic reaction or persistent side effects occur.',
      'Maintain a healthy lifestyle for better results, including avoiding smoking, alcohol, excessive heat exposure to testes, and managing stress properly.'
    ],
    dosage: 'Recommended dose is 1 capsule once or twice daily after meals, administered orally with water, or as directed by a healthcare professional.',
    howItWorks:
      'Spermogain Capsule works by improving sperm production, movement, and overall sperm health. Coenzyme Q10 and L-Carnitine provide energy to sperm cells, helping improve sperm activity and motility. Lycopene, Astaxanthin, Vitamin E, and Selenium act as antioxidants that protect sperm cells and DNA from oxidative stress and cellular damage. Zinc, Folic Acid, Vitamin B12, and Vitamin B6 support healthy sperm formation, DNA synthesis, and reproductive cell development. Vitamin D3 supports male hormone balance, especially testosterone production, which is essential for spermatogenesis. L-Arginine improves blood flow to reproductive organs, supporting sperm development and reproductive function. Overall, Spermogain helps improve sperm count, sperm movement, sperm quality, and male fertility potential.',
    seoTitle: 'Spermogain Capsule | AJ Trade Link',
    seoDescription: 'Spermogain capsule with CoQ10, L-Carnitine, antioxidants, vitamins, and minerals for male fertility and sperm health support from AJ Trade Link.',
    price: "NPR 58.40 / Capsule"
  },
  {
    id: 'emfoli-dha',
    name: 'Emfoli DHA',
    slug: 'emfoli-dha',
    categorySlug: 'gynaecology',
    shortDescription: 'Prenatal softgel capsule with active folate, B-vitamins, and DHA for fetal neural development and maternal health.',
    overview:
      'Emfoli DHA is a prenatal nutritional supplement that supports fetal neural development and maternal health through active folate, B-vitamins, and DHA supplementation. It is mainly used to support healthy pregnancy, fetal brain development, and maternal nutritional status.',
    image: medicineImages['emfoli-dha'][0],
    images: [...medicineImages['emfoli-dha']],
    form: 'Softgel Capsule',
    packSize: 'Alu -Alu, Box of 10 x 1 x 10 softgel capsules (100 capsules)',
    composition:
      'L-Methylfolate 800 mcg, Cyanocobalamin 15 mcg, Pyridoxal-5 Phosphate 0.5 mg, and Docosahexaenoic Acid (DHA) 200 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    benefits: [
      'Supports fetal brain and eye development through DHA.',
      'Helps prevent neural tube defects and supports DNA formation with L-Methylfolate.',
      'Improves red blood cell production and helps prevent anemia through Vitamin B12.',
      'Supports nerve health and brain development with Vitamin B6.',
      'Enhances overall maternal nutrition during pregnancy and preconception.',
      'Supports healthy fetal growth and development.',
      'Helps maintain normal homocysteine levels for better pregnancy outcomes.'
    ],
    indications: [
      'Preconception and prenatal nutritional supplementation.',
      'Prevention of neural tube defects due to folate deficiency.',
      'Support for fetal brain, eye, and nervous system development.',
      'Folate and Vitamin B12 deficiency during pregnancy.',
      'Maternal anemia and nutritional support.',
      'Support during early pregnancy for proper embryonic development.'
    ],
    sideEffects: [
      'Nausea or gastric discomfort',
      'Bloating or mild indigestion',
      'Fishy aftertaste or burping due to DHA',
      'Rare headache or mild dizziness',
      'Rare allergic reactions such as rash or itching'
    ],
    precautions: [
      'Use only under medical supervision during pregnancy or while planning pregnancy.',
      'Use cautiously in patients with fish or soy allergy, depending on the DHA source.',
      'Do not exceed the recommended dose to avoid vitamin imbalance.',
      'Inform the doctor if taking anticonvulsants, anticoagulants, or other nutritional supplements.',
      'Use carefully in patients with liver or kidney disorders.',
      'Stop use and seek medical advice if allergic reactions or persistent side effects occur.',
      'Store in a cool, dry place away from moisture and direct sunlight.'
    ],
    dosage: 'Recommended dose is 1 softgel capsule once daily after meals, administered orally with water, or as directed by a healthcare professional.',
    howItWorks:
      'Emfoli DHA works by supplying essential nutrients needed for healthy pregnancy and fetal development. L-Methylfolate is the active form of folate and supports proper formation of the baby\'s brain and spinal cord by helping cell growth and DNA synthesis. Vitamin B12 and Vitamin B6 help healthy blood cell formation and support normal nerve and brain development in both mother and baby. DHA becomes part of the baby\'s brain and eye tissues, supporting proper brain growth and vision development. Overall, Emfoli DHA supports healthy fetal development, especially brain, spine, and eye formation, while improving maternal nutritional status.',
    seoTitle: 'Emfoli DHA Softgel Capsule | AJ Trade Link',
    seoDescription: 'Emfoli DHA softgel capsule with L-Methylfolate, DHA, Vitamin B12, and Vitamin B6 for prenatal nutrition and fetal neural development support from AJ Trade Link.',
    price: "NPR 29 / Capsule"
  }
]

export const getProductBySlug = (slug: string) => products.find((product) => product.slug === slug)

export const getProductsByCategory = (categorySlug: string) =>
  getCategoryBySlug(categorySlug)?.productSlugs
    .map((productSlug) => getProductBySlug(productSlug))
    .filter((product): product is Product => Boolean(product)) || products.filter((product) => product.categorySlug === categorySlug)
