Самостоятельная работа №2: Turbopack vs Vite, оптимизация сборки и bundle

Содержимое архива:
- vite-mini-tasks/ — проект Vite + React Router, выполнена сборка, есть stats.html.
- next-mini-tasks/ — проект Next.js, выполнена сборка .next, доступен анализатор через npm run analyze.
- report/Отчет_СР2_Turbopack_vs_Vite.docx — готовый отчет.
- report_assets/ — изображения терминала и сводки, использованные в отчете.

Команды для проверки:
1) Vite:
   cd vite-mini-tasks
   npm i
   npm run build
   npm run dev

2) Next.js:
   cd next-mini-tasks
   npm i
   npm run build
   npm run dev -- --turbo
   npm run analyze

Примечание: node_modules не включены в архив, чтобы файл был меньше. После распаковки нужно выполнить npm i.
