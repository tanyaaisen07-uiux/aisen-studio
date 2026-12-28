import site from "./site.js";
import cases from "./cases.js";

// Страницы кейсов: только проекты с полноценным кейсом, на каждом языке сайта.
// "casePage": true: страница есть не на всех языках; там, где её нет, карточка ведёт на живой сайт (Raum & Form, ES).
// «Следующий проект» берётся из общего списка: если у него нет кейса, ведём на страницу Work.
export default site.languages.flatMap((lang) =>
  cases
    .map((item, i) => ({ item, next: cases[(i + 1) % cases.length] }))
    .filter(({ item }) => (item.hasCase || item.casePage) && item.case && item.case[lang])
    .map(({ item, next }) => ({ lang, item, next, content: item.case[lang], langs: site.languages.filter((l) => item.case[l]) }))
);
