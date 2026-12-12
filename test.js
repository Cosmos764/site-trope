// === ПАРА 22: БЫСТРАЯ ПРОВЕРКА ===

console.log("--- 1. Таблица каталога ---");
console.table(catalog);
console.log("Всего записей:", catalog.length);

console.log("\n--- 2. Массив названий (map) ---");
const names = catalog.map(item => item.name);
console.log(names);

console.log("\n--- 3. Отбор записей (filter) ---");
const longNames = catalog.filter(item => item.name.length > 8);
console.log("Названий длиннее 8 символов:", longNames.length);

console.log("\n--- 4. Поиск одной записи (find) ---");
const found = catalog.find(item => item.name === "Берег реки");
console.log("Найдено:", found);
const notFound = catalog.find(item => item.name === "Космос");
console.log("Поиск несуществующего (должно быть undefined):", notFound);

console.log("\n--- 5. Проверка filterByText ---");
console.log("Пустой запрос (ожидаем 3):", filterByText(catalog, "").length);
console.log("Часть названия 'лес':", filterByText(catalog, "лес"));
console.log("Другой регистр и пробелы (ожидаем 1):", filterByText(catalog, "  ЛЕС  ").length);
console.log("Нет совпадений (ожидаем []):", filterByText(catalog, "нет такой записи"));

console.log("\n=== ПРОВЕРКА ЗАВЕРШЕНА ===");
