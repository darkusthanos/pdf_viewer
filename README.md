PDF Viewer



Запуск проекта



\### 1. Клонируйте репозиторий

```bash

git clone https://github.com/darkusthanos/pdf\_viewer.git

```



\### 2. Создайте `.env` для backend

Файл \*\*`pdf\_viewer\_backend/.env`\*\*:

```env

DB\_HOST=db

DB\_PORT=5432

DB\_USER=postgres

DB\_PASSWORD=postgres

DB\_NAME=pdf_viewer

```



\### 3. Запустите проект в Docker

```bash

docker compose up --build

```



После запуска:

\- \*\*Frontend:\*\* http://localhost:5173  

\- \*\*Backend API:\*\* http://localhost:3000  

\- \*\*PostgreSQL:\*\* `localhost:5432` (user: `postgres`, password: `postgres`)





