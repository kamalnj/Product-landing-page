// À coller dans Google Sheets > Extensions > Apps Script
const OWNER_EMAIL = "najikamal100@gmail.com , "; // <-- votre email de réception
const SHEET_NAME = "Commandes";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = e.parameter || {};
    if (p.website) return ContentService.createTextOutput("ignored"); // anti-spam

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Date", "Produit", "Quantité", "Total", "Nom", "Téléphone", "Ville", "Adresse", "Statut"]);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), p.product, p.quantity, p.total, p.name, "'" + p.phone, p.city, p.address, "Nouvelle"]);

    const body =
      "Nouvelle commande\n\n" +
      "Produit : " + p.product + "\n" +
      "Quantité : " + p.quantity + "\n" +
      "Total : " + p.total + " (livraison gratuite, paiement à la livraison)\n\n" +
      "Nom : " + p.name + "\n" +
      "Téléphone : " + p.phone + "\n" +
      "Ville : " + p.city + "\n" +
      "Adresse : " + p.address + "\n";
    MailApp.sendEmail(OWNER_EMAIL, "Nouvelle commande - " + p.name + " (" + p.city + ")", body);

    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("Le script fonctionne.");
}
