// Simplified list of Nepal's 7 provinces with a few representative districts
// each. Extend with the full 77-district list before production, or load
// from Firestore /locations if you want it editable without a redeploy.
export const provinces = [
  { name: "Koshi", districts: ["Morang", "Sunsari", "Jhapa", "Ilam"] },
  { name: "Madhesh", districts: ["Dhanusha", "Mahottari", "Bara", "Parsa"] },
  { name: "Bagmati", districts: ["Kathmandu", "Lalitpur", "Bhaktapur", "Chitwan"] },
  { name: "Gandaki", districts: ["Kaski", "Tanahun", "Syangja", "Baglung"] },
  { name: "Lumbini", districts: ["Rupandehi", "Banke", "Dang", "Kapilvastu"] },
  { name: "Karnali", districts: ["Surkhet", "Dailekh", "Jumla"] },
  { name: "Sudurpashchim", districts: ["Kailali", "Kanchanpur", "Doti"] },
];
