// 1) Collez ici l'URL de votre Google Apps Script (voir README.md)
export const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbytcVlBCHW9WUoxNylbpIgWSDxLaDaK8Tb6pTGPf2OpXT6zYQAIbvYpDMRtM9Z73DAhJg/exec";

// 2) Modifiez les prix (en DH) ici
export const PRODUCTS = [
  {
    id: "black-good",
    name: "بلاك غود",
    brand: "Christian Good",
    price: 199,
    tagline: "عطر ليلي دافئ، بلمسة عنبرية جريئة",
    cover: "/images/black-cover.jpg",
    open: "/images/black-open.jpg",
    theme: "black",
  },
  {
    id: "paradox-bloom",
    name: "بارادوكس بلوم",
    brand: "Raflilia",
    price: 199,
    tagline: "زهري ناعم، منعش ويناسب كل يوم",
    cover: "/images/paradox-cover.jpg",
    open: "/images/paradox-open.jpg",
    theme: "pink",
  },
  {
    id: "lunar-paris",
    name: "لونار باريس",
    brand: "Raflilia",
    price: 199,
    tagline: "أناقة باريسية بنفحة وردية هادئة",
    cover: "/images/lunar-cover.jpg",
    open: "/images/lunar-open.jpg",
    theme: "sand",
  },
  {
    id: "magtanic",
    name: "ماغتانيك",
    brand: "Christian Good",
    price: 199,
    tagline: "عطر شرقي ذهبي بحضور قوي",
    cover: null,
    open: "/images/magtanic-open.jpg",
    theme: "violet",
  },
];

export const BOX_CONTENT = [
  "عطر (Eau de Parfum)",
  "عطر صغير للحقيبة",
  "جل الاستحمام المعطر 110 مل",
  "لوشن الجسم المعطر 110 مل",
  "بخاخ الجسم 100 مل",
];
