// 1 uzduotis
let a = 10;
let b = 7;

if (a > b) {
    console.log("a didesnis uz b");
}
 else if (a < b) {
    console.log("b didesnis uz a");
} 
else {
    console.log("a ir b yra lygus");
}

// 2 uzduotis

let amzius = 20;

if (amizus <=12){
    console.log("Vaikas")
}
else if (amzius >=13 && amzius <=17) {
    console.log("Paauglys")
}
else if (amzius >=18 && amzius <=64) {
    console.log("Suages")
}
else {
    console.log("senjoras")
}

//3 uzduotis
let menuo = 3;

switch (menuo) {
    case "1":
        console.log("ziema")
        break;
    case "2":
        console.log("ziema")
        break;
    case "3":
        console.log("pavasaris")
        break;
    case "4":
        console.log("pavasaris")
        break;
    case "5":
        console.log("pavasaris")
        break;
    case "6":
        console.log("vasara")
        break;
    case "7":
        console.log("vasara")
        break;
    case "8":
        console.log("vasara")
        break;
    case "9":
        console.log("ruduo")
        break;
    case "10":
        console.log("ruduo")
        break;
    case "11":
        console.log("ruduo")
        break;
    case "12":
        console.log("ziema")
        break;
    default:
        console.log("neteisingas menuo");
}

//4 uzduotis

let balas = 61;

if (balas >= 90 && balas <= 100) {
    console.log("A");
}
 else if (balas >= 80) {
    console.log("B");
} 
else if (balas >= 70) {
    console.log("C");
} 
else if (balas >= 60) {
    console.log("D");
} 
else if (balas >= 50) {
    console.log("E");
} 
else if (balas >= 0) {
    console.log("nepakankamas");
} 
else {
    console.log("neteisingas balas");
}

//5 uzduotis

let valanda = 14;

if (valanda >= 5 && valanda <= 11) {
    console.log("rytas");
}
 else if (valanda >= 12 && valanda <= 17) {
    console.log("popiete");
} 
else if (valanda >= 18 && valanda <= 22) {
    console.log("vakaras");
}
 else if ((valanda >= 23 && valanda <= 23) , (valanda >= 0 && valanda <= 4)) {
    console.log("naktis");
}
 else {
    console.log("neteisinga valanda");
}

// 6 uzduotis

let diena = 1;

switch (diena) {
    case 1:
        console.log("siandien pirmadienis, sekmingos savaites pradzios");
        break;
    case 2:
        console.log("siandien antradienis");
        break;
    case 3:
        console.log("siandien treciadienis");
        break;
    case 4:
        console.log("siandien ketvirtadienis");
        break;
    case 5:
        console.log("siandien penktadienis");
        break;
    case 6:
        console.log("siandien sestadienis");
        break;
    case 7:
        console.log("siandien sekmadienis");
        break;
    default:
        console.log("neteisinga diena");
}

// 7 uzduotis

let sportas = "futbolas";

switch (sportas) {
    case "futbolas":
        console.log("reikes futbolo kamuolio");
        break;
    case "krepsinis":
        console.log("Reikes krepsinio kamuolio");
        break;
    case "tenisas":
        console.log("reikes teniso raketes ir kamuoliuko");
        break;
    default:
        console.log("Nezinoma sporto saka");
}

// 8 uzduotis

let skaicius = 11;

if (skaicius % 2 === 0) {
    console.log("skaicius yra lyginis");
} else {
    console.log("Skaicius yra nelyginis");
}

//9 uzduotis

let ivertinimas = 55;

if (ivertinimas >= 50 && ivertinimas <= 100) {
    console.log("Islaike");
} else if (ivertinimas >= 0) {
    console.log("Neislaike");
} else {
    console.log("Neteisingas ivertinimas");
}

//10 uzduotis

let salis = "Japonija";

switch (salis) {
    case "lietuva":
        console.log("sveiki Lietuvoje");
        break;
    case "japonija":
        console.log("こんにちは Japonijoje");
        break;
    case "italija":
        console.log("Ciao Italijoje");
        break;
    default:
        console.log("Nezinoma salis");
}
