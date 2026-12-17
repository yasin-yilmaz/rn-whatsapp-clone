const DATABASE_URL = process.env.DATABASE_URL?.replace(/\/$/, "");
if (!DATABASE_URL) throw new Error("DATABASE_URL tanımlı değil");

const firstNames = [
  "ahmet",
  "mehmet",
  "ayşe",
  "fatma",
  "elif",
  "zeynep",
  "can",
  "deniz",
  "emre",
  "burak",
  "selin",
  "ece",
  "mert",
  "ali",
  "irem",
];
const lastNames = [
  "yılmaz",
  "kaya",
  "demir",
  "çelik",
  "şahin",
  "yıldız",
  "aydın",
  "öztürk",
  "arslan",
  "doğan",
];
const pick = (list) => list[Math.floor(Math.random() * list.length)];

const users = {};
for (let i = 1; i <= 20; i++) {
  const userId = `seed-user-${String(i).padStart(2, "0")}`;
  const firstName = pick(firstNames);
  const lastName = pick(lastNames);
  const fullName = `${firstName} ${lastName}`;

  users[userId] = {
    userId,
    firstName,
    lastName,
    fullName,
    fullNameLower: fullName.toLocaleLowerCase("tr-TR"),
    email: `${userId}@demo.com`,
    about: "Seed kullanıcısı",
    signupDate: Date.now(),
  };
}

// PATCH mevcut kullanıcıları silmez, yalnızca seed kayıtlarını ekler/günceller
const response = await fetch(`${DATABASE_URL}/users.json`, {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(users),
});

if (!response.ok) {
  throw new Error(`Hata ${response.status}: ${await response.text()}`);
}
console.log("20 kullanıcı eklendi");
