/* Menu items and prices (all prices are per kg). Edit here to change the menu.
   Every item has its own page (its id plus .html). Items with an image also get a photo card.
   To add a photo to an item: put the file in assets/ and add image:'assets/name.webp' to its line. Until then the page shows a "Photo coming soon" picture.
   Items with home:true are shown in "Fresh from our kitchen" on the homepage. */
window.SAMPRADAYA_PRODUCTS={
  bobbatlu:{id:'bobbatlu',name:'Bobbatlu',te:'బొబ్బట్లు',category:'Sweets',price:700,pack:'1 kg',image:'assets/bobbatlu.webp',description:'Thin, soft flatbreads stuffed with a sweet chana dal and jaggery filling, finished with ghee.',home:true},
  ariselu:{id:'ariselu',name:'Ariselu',te:'అరిసెలు',category:'Sweets',price:700,pack:'1 kg',image:'assets/ariselu.webp',description:'A sesame-studded jaggery rice sweet with a soft, handmade texture.',home:true},
  sunnundalu:{id:'sunnundalu',name:'Sunnundalu',te:'సున్నుండలు',category:'Sweets',price:700,pack:'1 kg',image:'assets/sunnundalu.webp',description:'Traditional Telugu urad dal laddus, made fresh to order.',home:true},
  badhusha:{id:'badhusha',name:'Badhusha',te:'బాదుషా',category:'Sweets',price:700,pack:'1 kg',description:'A classic Telugu sweet, golden outside and soft inside, glazed in sugar syrup.'},
  'cashew-chikki':{id:'cashew-chikki',name:'Cashew Chikki',te:'జీడిపప్పు చిక్కీ',category:'Sweets',price:850,pack:'1 kg',description:'Crunchy cashew brittle, made fresh in small batches.'},
  'kesari-bobbatlu':{id:'kesari-bobbatlu',name:'Kesari Bobbatlu (Sajjappalu)',te:'కేసరి బొబ్బట్లు (సజ్జప్పాలు)',category:'Sweets',price:650,pack:'1 kg',description:'A festive sweet flatbread (sajjappalu) with a soft, sweet rava filling.'},
  'ravva-laddu':{id:'ravva-laddu',name:'Ravva Laddu',te:'రవ్వ లడ్డు',category:'Sweets',price:650,pack:'1 kg',description:'Soft, melt-in-the-mouth laddus made with ravva (semolina).'},
  kajjikayalu:{id:'kajjikayalu',name:'Kajjikayalu',te:'కజ్జికాయలు',category:'Sweets',price:650,pack:'1 kg',image:'assets/kajjikayalu.webp',description:'Crisp, golden half-moon pastries with a crimped edge and a sweet filling.'},
  'boondi-laddoo':{id:'boondi-laddoo',name:'Boondi Laddoo',te:'బూందీ లడ్డు',category:'Sweets',price:600,pack:'1 kg',image:'assets/boondi-laddoo.webp',description:'Golden laddus made of tiny fried boondi pearls, studded with cashew and raisin.'},
  boorelu:{id:'boorelu',name:'Boorelu (Poornalu)',te:'బూరెలు (పూర్ణాలు)',category:'Sweets',price:500,pack:'1 kg',description:'Golden fried sweet balls with a soft chana dal and jaggery filling.'},
  gavvalu:{id:'gavvalu',name:'Gavvalu',te:'గవ్వలు',category:'Sweets',price:600,pack:'1 kg',description:'Little shell-shaped sweets, crisp and coated in syrup.'},
  'chakra-baanaalu':{id:'chakra-baanaalu',name:'Chakra Baanaalu',te:'చక్ర బాణాలు',category:'Sweets',price:550,pack:'1 kg',description:'A traditional Telugu festive sweet, made fresh to order.'},
  chalimidi:{id:'chalimidi',name:'Chalimidi',te:'చలిమిడి',category:'Sweets',price:550,pack:'1 kg',description:'A soft, traditional sweet of rice flour and jaggery, often made for festivals.'},
  'palli-chikki':{id:'palli-chikki',name:'Palli Chikki',te:'పల్లీ చిక్కీ',category:'Sweets',price:550,pack:'1 kg',description:'Crunchy peanut brittle, made fresh in small batches.'},
  'dry-fruit-laddu':{id:'dry-fruit-laddu',name:'Dry Fruit Laddu',te:'డ్రై ఫ్రూట్ లడ్డు',category:'Sweets',price:700,pack:'1 kg',description:'Nutty laddus made with a mix of dry fruits.'},
  'poha-mixture':{id:'poha-mixture',name:'Poha Mixture',te:'పోహా మిక్చర్',category:'Savouries',price:650,pack:'1 kg',image:'assets/poha-mixture.webp',description:'A crunchy mix of crisp poha, roasted peanuts, cashew and curry leaves.',home:true},
  chekkalu:{id:'chekkalu',name:'Chekkalu',te:'చెక్కలు',category:'Savouries',price:550,pack:'1 kg',image:'assets/chekkalu.webp',description:'Flat, round, crunchy crackers studded with dal and curry leaf, fried golden.',home:true},
  janthikalu:{id:'janthikalu',name:'Janthikalu',te:'జంతికలు',category:'Savouries',price:500,pack:'1 kg',description:'A crisp, crunchy savoury snack, fried fresh to order.'},
  murukulu:{id:'murukulu',name:'Murukulu',te:'మురుకులు',category:'Savouries',price:500,pack:'1 kg',image:'assets/murukulu.webp',description:'Crisp, golden spirals with the familiar savoury bite of a festive Telugu kitchen.',home:true},
  'sanna-karappusa':{id:'sanna-karappusa',name:'Sanna Karappusa',te:'సన్న కారప్పూస',category:'Savouries',price:600,pack:'1 kg',image:'assets/sanna-karappusa.webp',description:'Fine, crisp, golden sev strands with curry leaves.'},
  'karapu-boondi':{id:'karapu-boondi',name:'Karapu Boondi',te:'కారం బూందీ',category:'Savouries',price:550,pack:'1 kg',description:'Crunchy, spiced boondi pearls, fried fresh to order.'},
  'spicy-corn-flakes':{id:'spicy-corn-flakes',name:'Spicy Corn Flakes',te:'స్పైసీ కార్న్ ఫ్లేక్స్',category:'Savouries',price:500,pack:'1 kg',description:'Crunchy corn flakes tossed in spices.'},
  'sambar-powder':{id:'sambar-powder',name:'Sambar Powder',te:'సాంబార్ పొడి',category:'Podis & Powders',price:150,pack:'250 g',unit:'250 g',description:'A fragrant blend for everyday sambar.'},
  'rasam-powder':{id:'rasam-powder',name:'Rasam Powder',te:'రసం పొడి',category:'Podis & Powders',price:150,pack:'250 g',unit:'250 g',description:'A peppery, aromatic blend for everyday rasam.'},
  'nuvvula-karam-podi':{id:'nuvvula-karam-podi',name:'Nuvvula Karam Podi',te:'నువ్వుల కారం పొడి',category:'Podis & Powders',price:150,pack:'250 g',unit:'250 g',description:'A karam podi made with sesame (nuvvulu), to mix with hot rice and ghee.'},
  'flaxseeds-karam-podi':{id:'flaxseeds-karam-podi',name:'Flaxseeds Karam Podi',te:'అవిసె గింజల కారం పొడి',category:'Podis & Powders',price:300,pack:'250 g',unit:'250 g',description:'A karam podi made with flaxseeds, to mix with hot rice and ghee.'},
  'pappula-podi':{id:'pappula-podi',name:'Pappula Podi',te:'పప్పుల పొడి',category:'Podis & Powders',price:200,pack:'250 g',unit:'250 g',description:'A lentil-based podi, to mix with hot rice and ghee.'},
  'kandi-podi':{id:'kandi-podi',name:'Kandi Podi',te:'కంది పొడి',category:'Podis & Powders',price:150,pack:'250 g',unit:'250 g',description:'A podi made with kandi (toor dal), to mix with hot rice and ghee.'},
  'idly-kaaram':{id:'idly-kaaram',name:'Idly Kaaram',te:'ఇడ్లీ కారం',category:'Podis & Powders',price:150,pack:'250 g',unit:'250 g',description:'A spicy powder to serve with idli and dosa.'},
  'munagaku-karam-podi':{id:'munagaku-karam-podi',name:'Munagaku Karam Podi',te:'మునగాకు కారం పొడి',category:'Podis & Powders',description:'A karam podi made with moringa (munagaku) leaves, to mix with hot rice and ghee.'},
  'nalla-kaaram':{id:'nalla-kaaram',name:'Nalla Kaaram',te:'నల్ల కారం',category:'Podis & Powders',description:'Nalla kaaram, a dark, spicy powder from the Telugu kitchen.'}
};

/* How prices are written everywhere on the site.
   Sweets and savouries are priced per kg. Any item can have its own unit, e.g. unit:'250 g'.
   An item with no price shows "Ask for price" until you add price:NNN (and unit if it is not per kg). */
window.SampradayaPrice={
  has:p=>typeof p.price==='number',
  unit:p=>p.unit||'kg',
  money:n=>'\u20b9'+n.toLocaleString('en-IN')
};
