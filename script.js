// ChemSpark - External JavaScript (script.js)
// Format: [no, symbol, name, mass, category, cssClass, col, row, state, shells, meltK, boilK, uses]
var ELEMENTS = [
  [1,"H","Hydrogen",1.008,"Reactive Nonmetals","nonmetal",1,1,"Gas","1","13.99","20.27","Fuel cells, ammonia synthesis"],
  [2,"He","Helium",4.0026,"Noble Gases","noble",18,1,"Gas","2","0.95","4.22","Cryogenic MRI cooling, balloons"],
  [3,"Li","Lithium",6.94,"Alkali Metals","alkali",1,2,"Solid","2, 1","453.65","1603","Lithium-ion rechargeable batteries"],
  [4,"Be","Beryllium",9.0122,"Alkaline Earth Metals","alkaline",2,2,"Solid","2, 2","1560","2742","Aerospace alloys, X-ray windows"],
  [5,"B","Boron",10.81,"Metalloids","metalloid",13,2,"Solid","2, 3","2349","4200","Borosilicate glass, fiberglass"],
  [6,"C","Carbon",12.011,"Reactive Nonmetals","nonmetal",14,2,"Solid","2, 4","3823","4300","Organic life, steel, carbon fibers"],
  [7,"N","Nitrogen",14.007,"Reactive Nonmetals","nonmetal",15,2,"Gas","2, 5","63.15","77.36","Fertilizers, 78% of atmosphere"],
  [8,"O","Oxygen",15.999,"Reactive Nonmetals","nonmetal",16,2,"Gas","2, 6","54.36","90.19","Respiration, steelmaking, rocket fuel"],
  [9,"F","Fluorine",18.998,"Halogens","halogen",17,2,"Gas","2, 7","53.48","85.03","Toothpaste fluoride, Teflon"],
  [10,"Ne","Neon",20.18,"Noble Gases","noble",18,2,"Gas","2, 8","24.56","27.07","Neon glow signs, gas lasers"],
  [11,"Na","Sodium",22.99,"Alkali Metals","alkali",1,3,"Solid","2, 8, 1","370.94","1156","Table salt (NaCl), street lamps"],
  [12,"Mg","Magnesium",24.305,"Alkaline Earth Metals","alkaline",2,3,"Solid","2, 8, 2","923","1363","Lightweight alloys, chlorophyll"],
  [13,"Al","Aluminium",26.982,"Post-Transition Metals","post",13,3,"Solid","2, 8, 3","933.47","2743","Aircraft bodies, cans, foil"],
  [14,"Si","Silicon",28.085,"Metalloids","metalloid",14,3,"Solid","2, 8, 4","1687","3538","Microchips, solar panels, glass"],
  [15,"P","Phosphorus",30.974,"Reactive Nonmetals","nonmetal",15,3,"Solid","2, 8, 5","317.3","553.7","Fertilizers, DNA, safety matches"],
  [16,"S","Sulfur",32.06,"Reactive Nonmetals","nonmetal",16,3,"Solid","2, 8, 6","388.36","717.8","Sulfuric acid, rubber vulcanization"],
  [17,"Cl","Chlorine",35.45,"Halogens","halogen",17,3,"Gas","2, 8, 7","171.6","239.11","Water disinfection, PVC plastics"],
  [18,"Ar","Argon",39.948,"Noble Gases","noble",18,3,"Gas","2, 8, 8","83.81","87.3","Light bulbs, arc welding gas"],
  [19,"K","Potassium",39.098,"Alkali Metals","alkali",1,4,"Solid","2, 8, 8, 1","336.7","1032","Crop fertilizers, nerve signals"],
  [20,"Ca","Calcium",40.078,"Alkaline Earth Metals","alkaline",2,4,"Solid","2, 8, 8, 2","1115","1757","Bones, teeth, limestone, cement"],
  [21,"Sc","Scandium",44.956,"Transition Metals","transition",3,4,"Solid","2, 8, 9, 2","1814","3109","Aerospace aluminum alloys"],
  [22,"Ti","Titanium",47.867,"Transition Metals","transition",4,4,"Solid","2, 8, 10, 2","1941","3560","Jet engines, surgical implants"],
  [23,"V","Vanadium",50.942,"Transition Metals","transition",5,4,"Solid","2, 8, 11, 2","2183","3680","High-strength tool steel"],
  [24,"Cr","Chromium",51.996,"Transition Metals","transition",6,4,"Solid","2, 8, 13, 1","2180","2944","Stainless steel, chrome plating"],
  [25,"Mn","Manganese",54.938,"Transition Metals","transition",7,4,"Solid","2, 8, 13, 2","1519","2334","Steel production, battery cathodes"],
  [26,"Fe","Iron",55.845,"Transition Metals","transition",8,4,"Solid","2, 8, 14, 2","1811","3134","Structural steel, hemoglobin"],
  [27,"Co","Cobalt",58.933,"Transition Metals","transition",9,4,"Solid","2, 8, 15, 2","1768","3200","Battery cathodes, blue glass"],
  [28,"Ni","Nickel",58.693,"Transition Metals","transition",10,4,"Solid","2, 8, 16, 2","1728","3003","Stainless steel, coins"],
  [29,"Cu","Copper",63.546,"Transition Metals","transition",11,4,"Solid","2, 8, 18, 1","1357.77","2835","Electrical wiring, brass, bronze"],
  [30,"Zn","Zinc",65.38,"Transition Metals","transition",12,4,"Solid","2, 8, 18, 2","692.68","1180","Galvanized steel, brass"],
  [31,"Ga","Gallium",69.723,"Post-Transition Metals","post",13,4,"Solid","2, 8, 18, 3","302.91","2673","Blue LEDs, semiconductors"],
  [32,"Ge","Germanium",72.63,"Metalloids","metalloid",14,4,"Solid","2, 8, 18, 4","1211.4","3106","Fiber optics, infrared lenses"],
  [33,"As","Arsenic",74.922,"Metalloids","metalloid",15,4,"Solid","2, 8, 18, 5","1090","887","Semiconductor doping"],
  [34,"Se","Selenium",78.971,"Reactive Nonmetals","nonmetal",16,4,"Solid","2, 8, 18, 6","494","958","Solar cells, photocopiers"],
  [35,"Br","Bromine",79.904,"Halogens","halogen",17,4,"Liquid","2, 8, 18, 7","265.8","332","Flame retardants, pharmaceuticals"],
  [36,"Kr","Krypton",83.798,"Noble Gases","noble",18,4,"Gas","2, 8, 18, 8","115.78","119.93","High-speed flash photography"],
  [37,"Rb","Rubidium",85.468,"Alkali Metals","alkali",1,5,"Solid","2, 8, 18, 8, 1","312.45","961","Atomic clocks, laser cooling"],
  [38,"Sr","Strontium",87.62,"Alkaline Earth Metals","alkaline",2,5,"Solid","2, 8, 18, 8, 2","1050","1650","Crimson fireworks, magnets"],
  [39,"Y","Yttrium",88.906,"Transition Metals","transition",3,5,"Solid","2, 8, 18, 9, 2","1799","3203","LED phosphors, YAG lasers"],
  [40,"Zr","Zirconium",91.224,"Transition Metals","transition",4,5,"Solid","2, 8, 18, 10, 2","2128","4650","Nuclear cladding, cubic zirconia"],
  [41,"Nb","Niobium",92.906,"Transition Metals","transition",5,5,"Solid","2, 8, 18, 12, 1","2750","5017","Superconducting MRI magnets"],
  [42,"Mo","Molybdenum",95.95,"Transition Metals","transition",6,5,"Solid","2, 8, 18, 13, 1","2896","4912","High-temperature steel alloys"],
  [43,"Tc","Technetium",98,"Transition Metals","transition",7,5,"Solid","2, 8, 18, 13, 2","2430","4538","Medical diagnostic imaging"],
  [44,"Ru","Ruthenium",101.07,"Transition Metals","transition",8,5,"Solid","2, 8, 18, 15, 1","2607","4423","Chip resistors, catalysts"],
  [45,"Rh","Rhodium",102.91,"Transition Metals","transition",9,5,"Solid","2, 8, 18, 16, 1","2237","3968","Car catalytic converters"],
  [46,"Pd","Palladium",106.42,"Transition Metals","transition",10,5,"Solid","2, 8, 18, 18","1828.05","3236","Catalytic converters, capacitors"],
  [47,"Ag","Silver",107.87,"Transition Metals","transition",11,5,"Solid","2, 8, 18, 18, 1","1234.93","2435","Solar cells, electrical contacts"],
  [48,"Cd","Cadmium",112.41,"Transition Metals","transition",12,5,"Solid","2, 8, 18, 18, 2","594.22","1040","CdTe solar panels, control rods"],
  [49,"In","Indium",114.82,"Post-Transition Metals","post",13,5,"Solid","2, 8, 18, 18, 3","429.75","2345","Touchscreen ITO coatings"],
  [50,"Sn","Tin",118.71,"Post-Transition Metals","post",14,5,"Solid","2, 8, 18, 18, 4","505.08","2875","Electronics solder, bronze"],
  [51,"Sb","Antimony",121.76,"Metalloids","metalloid",15,5,"Solid","2, 8, 18, 18, 5","903.78","1908","Flame retardants, batteries"],
  [52,"Te","Tellurium",127.6,"Metalloids","metalloid",16,5,"Solid","2, 8, 18, 18, 6","722.66","1261","Solar panels, thermoelectric coolers"],
  [53,"I","Iodine",126.9,"Halogens","halogen",17,5,"Solid","2, 8, 18, 18, 7","386.85","457.4","Iodized salt, antiseptics"],
  [54,"Xe","Xenon",131.29,"Noble Gases","noble",18,5,"Gas","2, 8, 18, 18, 8","161.4","165.05","Space ion thrusters, flash lamps"],
  [55,"Cs","Cesium",132.91,"Alkali Metals","alkali",1,6,"Solid","2, 8, 18, 18, 8, 1","301.7","944","SI second atomic clocks"],
  [56,"Ba","Barium",137.33,"Alkaline Earth Metals","alkaline",2,6,"Solid","2, 8, 18, 18, 8, 2","1000","2118","Medical X-ray imaging, fireworks"],
  [57,"La","Lanthanum",138.91,"Lanthanides","lanthanide",4,9,"Solid","2, 8, 18, 18, 9, 2","1193","3737","Camera lenses, hybrid batteries"],
  [58,"Ce","Cerium",140.12,"Lanthanides","lanthanide",5,9,"Solid","2, 8, 18, 19, 9, 2","1068","3716","Lighter flints, glass polishing"],
  [59,"Pr","Praseodymium",140.91,"Lanthanides","lanthanide",6,9,"Solid","2, 8, 18, 21, 8, 2","1208","3403","Welder goggles, strong magnets"],
  [60,"Nd","Neodymium",144.24,"Lanthanides","lanthanide",7,9,"Solid","2, 8, 18, 22, 8, 2","1297","3347","EV motor magnets, speakers"],
  [61,"Pm","Promethium",145,"Lanthanides","lanthanide",8,9,"Solid","2, 8, 18, 23, 8, 2","1315","3273","Miniature nuclear batteries"],
  [62,"Sm","Samarium",150.36,"Lanthanides","lanthanide",9,9,"Solid","2, 8, 18, 24, 8, 2","1345","2173","High-temp SmCo magnets"],
  [63,"Eu","Europium",151.96,"Lanthanides","lanthanide",10,9,"Solid","2, 8, 18, 25, 8, 2","1099","1802","LED phosphors, banknote ink"],
  [64,"Gd","Gadolinium",157.25,"Lanthanides","lanthanide",11,9,"Solid","2, 8, 18, 25, 9, 2","1585","3273","MRI contrast agents"],
  [65,"Tb","Terbium",158.93,"Lanthanides","lanthanide",12,9,"Solid","2, 8, 18, 27, 8, 2","1629","3396","Green lamp phosphors"],
  [66,"Dy","Dysprosium",162.5,"Lanthanides","lanthanide",13,9,"Solid","2, 8, 18, 28, 8, 2","1680","2840","EV traction magnets"],
  [67,"Ho","Holmium",164.93,"Lanthanides","lanthanide",14,9,"Solid","2, 8, 18, 29, 8, 2","1734","2873","Medical lasers, magnet poles"],
  [68,"Er","Erbium",167.26,"Lanthanides","lanthanide",15,9,"Solid","2, 8, 18, 30, 8, 2","1802","3141","Fiber-optic amplifiers"],
  [69,"Tm","Thulium",168.93,"Lanthanides","lanthanide",16,9,"Solid","2, 8, 18, 31, 8, 2","1818","2223","Portable X-ray sources"],
  [70,"Yb","Ytterbium",173.05,"Lanthanides","lanthanide",17,9,"Solid","2, 8, 18, 32, 8, 2","1097","1469","Optical atomic clocks"],
  [71,"Lu","Lutetium",174.97,"Lanthanides","lanthanide",18,9,"Solid","2, 8, 18, 32, 9, 2","1925","3675","PET medical scanners"],
  [72,"Hf","Hafnium",178.49,"Transition Metals","transition",4,6,"Solid","2, 8, 18, 32, 10, 2","2506","4876","CPU transistors, nuclear rods"],
  [73,"Ta","Tantalum",180.95,"Transition Metals","transition",5,6,"Solid","2, 8, 18, 32, 11, 2","3290","5731","Smartphone capacitors"],
  [74,"W","Tungsten",183.84,"Transition Metals","transition",6,6,"Solid","2, 8, 18, 32, 12, 2","3695","6203","Cutting tools, lamp filaments"],
  [75,"Re","Rhenium",186.21,"Transition Metals","transition",7,6,"Solid","2, 8, 18, 32, 13, 2","3459","5869","Jet turbine blades"],
  [76,"Os","Osmium",190.23,"Transition Metals","transition",8,6,"Solid","2, 8, 18, 32, 14, 2","3306","5285","Fountain pen nibs, contacts"],
  [77,"Ir","Iridium",192.22,"Transition Metals","transition",9,6,"Solid","2, 8, 18, 32, 15, 2","2719","4403","Spark plugs, crucibles"],
  [78,"Pt","Platinum",195.08,"Transition Metals","transition",10,6,"Solid","2, 8, 18, 32, 17, 1","2041.4","4098","Fuel cells, jewelry, catalysts"],
  [79,"Au","Gold",196.97,"Transition Metals","transition",11,6,"Solid","2, 8, 18, 32, 18, 1","1337.33","3243","Electronics bonding, jewelry"],
  [80,"Hg","Mercury",200.59,"Transition Metals","transition",12,6,"Liquid","2, 8, 18, 32, 18, 2","234.32","629.88","Barometers, manometers"],
  [81,"Tl","Thallium",204.38,"Post-Transition Metals","post",13,6,"Solid","2, 8, 18, 32, 18, 3","577","1746","Infrared optics, medical imaging"],
  [82,"Pb","Lead",207.2,"Post-Transition Metals","post",14,6,"Solid","2, 8, 18, 32, 18, 4","600.61","2022","Car batteries, radiation shielding"],
  [83,"Bi","Bismuth",208.98,"Post-Transition Metals","post",15,6,"Solid","2, 8, 18, 32, 18, 5","544.7","1837","Medicines, lead-free alloys"],
  [84,"Po","Polonium",209,"Post-Transition Metals","post",16,6,"Solid","2, 8, 18, 32, 18, 6","527","1235","Anti-static ionizers"],
  [85,"At","Astatine",210,"Halogens","halogen",17,6,"Solid","2, 8, 18, 32, 18, 7","575","610","Alpha radiotherapy research"],
  [86,"Rn","Radon",222,"Noble Gases","noble",18,6,"Gas","2, 8, 18, 32, 18, 8","202","211.5","Seismic tracing research"],
  [87,"Fr","Francium",223,"Alkali Metals","alkali",1,7,"Solid","2, 8, 18, 32, 18, 8, 1","300","950","Atomic physics research"],
  [88,"Ra","Radium",226,"Alkaline Earth Metals","alkaline",2,7,"Solid","2, 8, 18, 32, 18, 8, 2","973","2010","Cancer radiotherapy (Ra-223)"],
  [89,"Ac","Actinium",227,"Actinides","actinide",4,10,"Solid","2, 8, 18, 32, 18, 9, 2","1500","3500","Targeted alpha therapy"],
  [90,"Th","Thorium",232.04,"Actinides","actinide",5,10,"Solid","2, 8, 18, 32, 18, 10, 2","2023","5061","Nuclear fuel research, optics"],
  [91,"Pa","Protactinium",231.04,"Actinides","actinide",6,10,"Solid","2, 8, 18, 32, 20, 9, 2","1841","4300","Radiometric dating"],
  [92,"U","Uranium",238.03,"Actinides","actinide",7,10,"Solid","2, 8, 18, 32, 21, 9, 2","1405.3","4404","Nuclear power reactor fuel"],
  [93,"Np","Neptunium",237,"Actinides","actinide",8,10,"Solid","2, 8, 18, 32, 22, 9, 2","917","4175","Space RTG fuel precursor"],
  [94,"Pu","Plutonium",244,"Actinides","actinide",9,10,"Solid","2, 8, 18, 32, 24, 8, 2","912.5","3505","Deep-space rover power"],
  [95,"Am","Americium",243,"Actinides","actinide",10,10,"Solid","2, 8, 18, 32, 25, 8, 2","1449","2880","Household smoke detectors"],
  [96,"Cm","Curium",247,"Actinides","actinide",11,10,"Solid","2, 8, 18, 32, 25, 9, 2","1613","3383","Mars rover rock spectrometers"],
  [97,"Bk","Berkelium",247,"Actinides","actinide",12,10,"Solid","2, 8, 18, 32, 27, 8, 2","1259","2900","Superheavy element synthesis"],
  [98,"Cf","Californium",251,"Actinides","actinide",13,10,"Solid","2, 8, 18, 32, 28, 8, 2","1173","1743","Reactor startup neutron source"],
  [99,"Es","Einsteinium",252,"Actinides","actinide",14,10,"Solid","2, 8, 18, 32, 29, 8, 2","1133","1269","Nuclear research"],
  [100,"Fm","Fermium",257,"Actinides","actinide",15,10,"Solid","2, 8, 18, 32, 30, 8, 2","1800","N/A","Fission research"],
  [101,"Md","Mendelevium",258,"Actinides","actinide",16,10,"Solid","2, 8, 18, 32, 31, 8, 2","1100","N/A","Heavy-actinide chemistry"],
  [102,"No","Nobelium",259,"Actinides","actinide",17,10,"Solid","2, 8, 18, 32, 32, 8, 2","1100","N/A","Quantum chemistry research"],
  [103,"Lr","Lawrencium",266,"Actinides","actinide",18,10,"Solid","2, 8, 18, 32, 32, 8, 3","1900","N/A","Single-atom ionization studies"],
  [104,"Rf","Rutherfordium",267,"Transition Metals","transition",4,7,"Solid","2, 8, 18, 32, 32, 10, 2","2400","5800","Superheavy chemistry research"],
  [105,"Db","Dubnium",268,"Transition Metals","transition",5,7,"Solid","2, 8, 18, 32, 32, 11, 2","N/A","N/A","Superheavy chemistry research"],
  [106,"Sg","Seaborgium",269,"Transition Metals","transition",6,7,"Solid","2, 8, 18, 32, 32, 12, 2","N/A","N/A","Carbonyl complex research"],
  [107,"Bh","Bohrium",270,"Transition Metals","transition",7,7,"Solid","2, 8, 18, 32, 32, 13, 2","N/A","N/A","Relativistic volatility research"],
  [108,"Hs","Hassium",277,"Transition Metals","transition",8,7,"Solid","2, 8, 18, 32, 32, 14, 2","N/A","N/A","Tetroxide research"],
  [109,"Mt","Meitnerium",278,"Transition Metals","transition",9,7,"Solid","2, 8, 18, 32, 32, 15, 2","N/A","N/A","Nuclear stability research"],
  [110,"Ds","Darmstadtium",281,"Transition Metals","transition",10,7,"Solid","2, 8, 18, 32, 32, 16, 2","N/A","N/A","Superheavy decay physics"],
  [111,"Rg","Roentgenium",282,"Transition Metals","transition",11,7,"Solid","2, 8, 18, 32, 32, 17, 2","N/A","N/A","Relativistic d-orbital studies"],
  [112,"Cn","Copernicium",285,"Transition Metals","transition",12,7,"Liquid","2, 8, 18, 32, 32, 18, 2","N/A","357","Volatility physics research"],
  [113,"Nh","Nihonium",286,"Post-Transition Metals","post",13,7,"Solid","2, 8, 18, 32, 32, 18, 3","700","1400","Decay spectroscopy"],
  [114,"Fl","Flerovium",289,"Post-Transition Metals","post",14,7,"Solid","2, 8, 18, 32, 32, 18, 4","200","380","Closed-subshell studies"],
  [115,"Mc","Moscovium",290,"Post-Transition Metals","post",15,7,"Solid","2, 8, 18, 32, 32, 18, 5","700","1400","Alpha-decay chain physics"],
  [116,"Lv","Livermorium",293,"Post-Transition Metals","post",16,7,"Solid","2, 8, 18, 32, 32, 18, 6","700","1100","Hot-fusion nuclear studies"],
  [117,"Ts","Tennessine",294,"Halogens","halogen",17,7,"Solid","2, 8, 18, 32, 32, 18, 7","700","883","Superheavy halogen studies"],
  [118,"Og","Oganesson",294,"Noble Gases","noble",18,7,"Solid","2, 8, 18, 32, 32, 18, 8","325","450","Relativistic shell theory"]
];

// Save & Apply Color Theme across all 5 pages
function changeTheme(themeName) {
  localStorage.setItem("chemspark_theme", themeName);
  document.body.className = "theme-" + themeName;

  var buttons = document.getElementsByClassName("theme-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active-theme");
  }
  var activeBtn = document.getElementById("btn-" + themeName);
  if (activeBtn) activeBtn.classList.add("active-theme");
}

function applySavedTheme() {
  var saved = localStorage.getItem("chemspark_theme") || "blue";
  changeTheme(saved);
}

// 1. Complete 118-Element Periodic Table (index.html)
var selectedNo = 6;

function loadTablePage() {
  var grid = document.getElementById("grid");
  var search = document.getElementById("searchBox");
  var cat = document.getElementById("catSelect");
  if (!grid) return;

  function renderGrid() {
    var text = search.value.toLowerCase().trim();
    var selectedCat = cat.value;
    grid.innerHTML = "";

    for (var i = 0; i < ELEMENTS.length; i++) {
      var el = ELEMENTS[i];
      var matchText = !text || el[2].toLowerCase().includes(text) || el[1].toLowerCase().includes(text) || String(el[0]) === text;
      var matchCat = selectedCat === "all" || el[4] === selectedCat;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.style.gridColumn = String(el[6]);
      btn.style.gridRow = String(el[7]);
      btn.className = "element-card " + el[5] + (el[0] === selectedNo ? " selected" : "") + (!(matchText && matchCat) ? " dimmed" : "");
      btn.innerHTML = "<span class='el-no'>" + el[0] + "</span><span class='el-sym'>" + el[1] + "</span><span class='el-name'>" + el[2] + "</span>";
      btn.onclick = (function (item) {
        return function () {
          selectedNo = item[0];
          renderGrid();
          showDetails(item);
        };
      })(el);
      grid.appendChild(btn);
    }

    var b1 = document.createElement("div");
    b1.className = "bridge-box";
    b1.style.gridColumn = "3";
    b1.style.gridRow = "6";
    b1.textContent = "57-71";
    grid.appendChild(b1);

    var b2 = document.createElement("div");
    b2.className = "bridge-box";
    b2.style.gridColumn = "3";
    b2.style.gridRow = "7";
    b2.textContent = "89-103";
    grid.appendChild(b2);
  }

  function showDetails(el) {
    var box = document.getElementById("details");
    box.innerHTML =
      "<div class='details-header'>" +
        "<div><small>Atomic No. " + el[0] + "</small><h2>" + el[2] + " (" + el[1] + ")</h2></div>" +
        "<div class='details-badge " + el[5] + "'><small>" + el[0] + "</small><span>" + el[1] + "</span></div>" +
      "</div>" +
      "<table>" +
        "<tr><td>Category</td><td><strong>" + el[4] + "</strong></td></tr>" +
        "<tr><td>Atomic Mass</td><td>" + el[3] + " u</td></tr>" +
        "<tr><td>State</td><td>" + el[8] + "</td></tr>" +
        "<tr><td>Electron Shells</td><td>" + el[9] + "</td></tr>" +
        "<tr><td>Melting / Boiling</td><td>" + el[10] + " K / " + el[11] + " K</td></tr>" +
        "<tr><td>Uses</td><td>" + el[12] + "</td></tr>" +
      "</table><br>" +
      "<a class='btn-link' style='width:100%;text-align:center;' href='properties.html'>View All Properties Table</a>";
  }

  search.addEventListener("input", renderGrid);
  cat.addEventListener("change", renderGrid);
  renderGrid();
  showDetails(ELEMENTS[5]); // Default Carbon
}

function resetTableFilters() {
  document.getElementById("searchBox").value = "";
  document.getElementById("catSelect").value = "all";
  document.getElementById("searchBox").dispatchEvent(new Event("input"));
}

// 2. Properties & Compare Two Elements (properties.html)
function loadPropertiesPage() {
  var tbody = document.getElementById("propBody");
  var filter = document.getElementById("propFilter");
  var selA = document.getElementById("cmpA");
  var selB = document.getElementById("cmpB");
  if (!tbody) return;

  for (var i = 0; i < ELEMENTS.length; i++) {
    var el = ELEMENTS[i];
    var optA = document.createElement("option");
    optA.value = el[0];
    optA.textContent = el[0] + ". " + el[2] + " (" + el[1] + ")";
    selA.appendChild(optA);

    var optB = document.createElement("option");
    optB.value = el[0];
    optB.textContent = el[0] + ". " + el[2] + " (" + el[1] + ")";
    selB.appendChild(optB);
  }
  selA.value = 11; // Sodium
  selB.value = 17; // Chlorine

  function updateComparison() {
    var elA = ELEMENTS[Number(selA.value) - 1];
    var elB = ELEMENTS[Number(selB.value) - 1];
    document.getElementById("compareBody").innerHTML =
      "<tr><td>Name</td><td><strong>" + elA[2] + " (" + elA[1] + ")</strong></td><td><strong>" + elB[2] + " (" + elB[1] + ")</strong></td></tr>" +
      "<tr><td>Atomic No.</td><td>" + elA[0] + "</td><td>" + elB[0] + "</td></tr>" +
      "<tr><td>Atomic Mass</td><td>" + elA[3] + " u</td><td>" + elB[3] + " u</td></tr>" +
      "<tr><td>Category</td><td>" + elA[4] + "</td><td>" + elB[4] + "</td></tr>" +
      "<tr><td>Electron Shells</td><td>" + elA[9] + "</td><td>" + elB[9] + "</td></tr>" +
      "<tr><td>State</td><td>" + elA[8] + "</td><td>" + elB[8] + "</td></tr>" +
      "<tr><td>Melting Point</td><td>" + elA[10] + " K</td><td>" + elB[10] + " K</td></tr>";
  }

  function fillTable() {
    var q = filter.value.toLowerCase();
    tbody.innerHTML = "";
    for (var i = 0; i < ELEMENTS.length; i++) {
      var el = ELEMENTS[i];
      if (el[2].toLowerCase().includes(q) || el[1].toLowerCase().includes(q)) {
        tbody.innerHTML += "<tr><td>" + el[0] + "</td><td><strong>" + el[1] + "</strong></td><td>" + el[2] + "</td><td>" + el[3] + "</td><td>" + el[4] + "</td><td>" + el[8] + "</td><td>" + el[9] + "</td></tr>";
      }
    }
  }

  selA.addEventListener("change", updateComparison);
  selB.addEventListener("change", updateComparison);
  filter.addEventListener("input", fillTable);
  updateComparison();
  fillTable();
}

// 3. 10-Question Quiz Score Calculator (quiz.html)
function checkQuiz(event) {
  event.preventDefault();
  var ans = { q1: "C", q2: "11", q3: "Mercury", q4: "Noble Gas", q5: "Fluorine", q6: "Au", q7: "8", q8: "Silicon", q9: "Nitrogen", q10: "Hydrogen" };
  var score = 0;
  for (var key in ans) {
    var choice = document.querySelector("input[name='" + key + "']:checked");
    if (choice && choice.value === ans[key]) score++;
  }
  document.getElementById("quizScore").innerHTML = "<strong>Your Score: " + score + " / 10 (" + (score * 10) + "%)</strong>";
}

// 4. Form Validation & DOM Table Update (feedback.html)
function submitFeedback(event) {
  event.preventDefault();
  var name = document.getElementById("sname").value.trim();
  var roll = document.getElementById("senroll").value.trim();
  var email = document.getElementById("semail").value.trim();
  var note = document.getElementById("snote").value.trim();
  var elem = document.getElementById("selement").value;

  document.getElementById("errName").textContent = "";
  document.getElementById("errRoll").textContent = "";
  document.getElementById("errEmail").textContent = "";
  document.getElementById("errNote").textContent = "";

  var ok = true;
  if (name.length < 3) { document.getElementById("errName").textContent = "Enter at least 3 letters."; ok = false; }
  if (roll.length < 8) { document.getElementById("errRoll").textContent = "Enter valid enrollment number."; ok = false; }
  if (!email.includes("@") || !email.includes(".")) { document.getElementById("errEmail").textContent = "Enter valid email address."; ok = false; }
  if (note.length < 10) { document.getElementById("errNote").textContent = "Enter at least 10 characters."; ok = false; }

  if (ok) {
    var table = document.getElementById("noteTable");
    var tr = document.createElement("tr");
    tr.innerHTML = "<td>" + name + "</td><td>" + roll.toUpperCase() + "</td><td>" + elem + "</td><td>" + note + "</td>";
    table.prepend(tr);
    document.getElementById("formMsg").textContent = "Observation validated and added to the table!";
    document.getElementById("feedbackForm").reset();
  }
}

// 5. Load & Parse XML File + Well-Formed Check (xml-data.html)
function loadXMLData() {
  var xmlBody = document.getElementById("xmlBody");
  if (!xmlBody) return;

  fetch("elements.xml")
    .then(function (res) { return res.text(); })
    .then(function (data) {
      var parser = new DOMParser();
      var xmlDoc = parser.parseFromString(data, "application/xml");
      var list = xmlDoc.getElementsByTagName("element");
      xmlBody.innerHTML = "";
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        xmlBody.innerHTML +=
          "<tr><td>" + el.getAttribute("atomicNumber") + "</td>" +
          "<td><strong>" + el.getAttribute("symbol") + "</strong></td>" +
          "<td>" + el.getElementsByTagName("name")[0].textContent + "</td>" +
          "<td>" + el.getElementsByTagName("atomic_mass")[0].textContent + " u</td>" +
          "<td>" + el.getElementsByTagName("category")[0].textContent + "</td></tr>";
      }
      document.getElementById("xmlMsg").textContent = "Well-formed XML loaded (" + list.length + " elements parsed from elements.xml).";
    });
}

function checkXmlBox() {
  var txt = document.getElementById("xmlCheckArea").value;
  var parser = new DOMParser();
  var doc = parser.parseFromString(txt, "application/xml");
  var err = doc.querySelector("parsererror");
  var out = document.getElementById("xmlCheckResult");
  if (err) {
    out.style.color = "#be123c";
    out.textContent = "Result: XML Error - check closing tags.";
  } else {
    out.style.color = "#047857";
    out.textContent = "Result: XML is well-formed.";
  }
}

window.onload = function () {
  applySavedTheme();
  loadTablePage();
  loadPropertiesPage();
  loadXMLData();
};