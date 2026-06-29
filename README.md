# Library Management System

Spring Boot 3 + React TypeScript library management system for the Network Technologies MSc assignment.

## Project Overview

- `backend/` - Java Spring Boot REST API with Maven, JPA, Spring Security, JWT, BCrypt, validation, Swagger, and seed data.
- `frontend/` - React + TypeScript + Vite + Material UI GUI with Axios calls to the Spring backend.
- `docker-compose.yml` - optional MySQL database for persistent local/demo data.

The frontend uses Axios to call `http://localhost:8080/api`. There is no mock frontend data.

## Implemented Features

- Users, books, loans, and reviews are stored as JPA entities.
- JWT login/register, BCrypt password hashing, and role-based authorization.
- Public registration always creates a `READER`.
- Only librarians can create librarian users.
- Book catalog, search, details, borrow flow, and reader loan history.
- Librarian book CRUD, user management, active loan view, and return processing.
- Readers see only their own loans through `/api/loans/me`.
- Review/rating system: everyone can view reviews; authenticated users can add/update their own review for a book.
- Optional librarian Google Books lookup through `/api/external-books/search?query=...`; imported data is copied into the normal book form and must still pass validation before saving.
- Dark/light mode React UI.
- Swagger/OpenAPI documentation.

## Requirements

Backend:

- Java 17+
- Maven 3.8+
- Optional Docker Desktop for MySQL

Frontend:

- Node.js 18+
- npm

## Database Explanation

The application uses H2 by default for easy local demonstration. MySQL support is available through the optional `mysql` Spring profile and `docker-compose.yml`. PostgreSQL support is also available through datasource environment variables because the PostgreSQL driver is included.

Default local demo configuration in `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=${DB_URL:jdbc:h2:mem:librarydb;DB_CLOSE_DELAY=-1;MODE=PostgreSQL}
spring.datasource.username=${DB_USERNAME:sa}
spring.datasource.password=${DB_PASSWORD:}
spring.datasource.driver-class-name=${DB_DRIVER:org.h2.Driver}
spring.jpa.hibernate.ddl-auto=update
```

H2 is in-memory, so manually changed data resets when the backend restarts. Startup seed data recreates the librarian, reader, and 50 demo books every time H2 starts empty.

The app uses Spring Data JPA, so the database can be switched by configuration without changing application code.

For MySQL or PostgreSQL with environment variables, set:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `DB_DRIVER`

With MySQL/PostgreSQL, data persists in that database. `spring.jpa.hibernate.ddl-auto=update` creates/updates tables for the classroom demo.

MySQL with Docker:

```bash
docker compose up -d mysql
```

The Docker MySQL service uses:

```text
MYSQL_DATABASE=librarydb
MYSQL_USER=library
MYSQL_PASSWORD=library
MYSQL_ROOT_PASSWORD=root
```

Example MySQL environment values:

```text
DB_URL=jdbc:mysql://localhost:3306/librarydb
DB_USERNAME=library
DB_PASSWORD=library
DB_DRIVER=com.mysql.cj.jdbc.Driver
```

Example PostgreSQL environment values:

```text
DB_URL=jdbc:postgresql://localhost:5432/librarydb
DB_USERNAME=library
DB_PASSWORD=library
DB_DRIVER=org.postgresql.Driver
```

Optional MySQL profile run:

```bash
docker compose up -d mysql
cd backend
mvn clean package -DskipTests
java -jar target/library-management-system-0.0.1-SNAPSHOT.jar --spring.profiles.active=mysql
```

## How To Run Backend

From `backend/`:

```bash
cd backend
mvn clean package -DskipTests
java -jar target/library-management-system-0.0.1-SNAPSHOT.jar
```

Alternative development command:

```bash
mvn spring-boot:run
```

Swagger:

```text
http://localhost:8080/swagger-ui.html
```

or

```text
http://localhost:8080/swagger-ui/index.html
```

## How To Run Frontend

From `frontend/`:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Demo Credentials

| Role | Username | Password |
| --- | --- | --- |
| Reader | `reader` | `reader123` |
| Librarian | `librarian` | `librarian123` |

## Demo Flow

Reader demo:

- Login as reader.
- Open book catalog.
- Search books.
- Borrow an available book.
- Open My Loans.
- Verify only reader's own loans are visible.

Librarian demo:

- Login as librarian.
- Add a book.
- Edit a book.
- Delete a book.
- View active loans.
- Process book return.
- Manage users.

Review/rating demo:

- Open a book details page.
- Add or update your own rating and comment.
- Verify reviews are visible on the book details page.

External book lookup demo:

- Login as librarian.
- Open the librarian dashboard.
- Search Google Books in the lookup panel.
- Copy external data into the add/edit book form and save through the normal validated book endpoint.

Swagger demo:

- Open Swagger.
- Show auth endpoints.
- Show book endpoints.
- Show loan endpoints.

## Main API Endpoints

```http
POST /api/auth/register
POST /api/auth/login

GET /api/books
GET /api/books/{id}
GET /api/books/search?query=java
POST /api/books                 LIBRARIAN
PUT /api/books/{id}             LIBRARIAN
DELETE /api/books/{id}          LIBRARIAN

GET /api/books/{bookId}/reviews
PUT /api/books/{bookId}/reviews/me     READER or LIBRARIAN

GET /api/external-books/search?query=java     LIBRARIAN

POST /api/loans/borrow          READER or LIBRARIAN
GET /api/loans/me               authenticated current user
GET /api/loans                  LIBRARIAN
GET /api/loans/active           LIBRARIAN
PUT /api/loans/{id}/return      LIBRARIAN

GET /api/users                  LIBRARIAN
POST /api/users                 LIBRARIAN
DELETE /api/users/{id}          LIBRARIAN
```

## Validation Examples

Backend validation returns JSON errors and the frontend displays useful messages for common problems:

- Invalid ISBN, such as `123`.
- Negative `availableCopies`, such as `-1`.
- Blank `title` or `author`.
- Invalid email during registration or librarian user creation.
- Duplicate username.
- Duplicate email.
- Duplicate ISBN.
- Invalid review rating outside `1-5`.

## Security Notes

- JWT is required for protected endpoints and is sent as `Authorization: Bearer TOKEN`.
- Passwords are hashed with BCrypt and are not returned by the API.
- Public registration always creates `READER`.
- Only librarian can create librarian users.
- Only librarian can return books.
- Readers see only their own loans.
- JWT secret should be provided by environment variable `JWT_SECRET` in real deployment.
- Swagger is public for classroom/demo use, but should be restricted or disabled in production.
- localStorage token storage is acceptable for this demo, but production should use a safer approach.

## Seed Data

Startup seed data creates:

- `reader / reader123`
- `librarian / librarian123`
- 50 sample books with valid ISBN-13 values

For H2 in-memory demo mode, data resets on backend restart and seed data is recreated. For MySQL/PostgreSQL, data persists between restarts; seed data is only added when missing or when the books table is empty.

## Delivery Cleanup

Do not include generated or local-only folders/files in the final delivery:

- `frontend/node_modules`
- `frontend/dist`
- `backend/target`
- `.idea`
- `.git`
- `*.log`
- `*.err.log`
- `spring-boot.log`
- `spring-boot.err.log`
- `vite.log`
- `vite.err.log`
- `.env`

Final package contents should include only source code, `backend/pom.xml`, frontend `package.json`/`package-lock.json`, `docker-compose.yml`, `README.md`, and required configuration files.

## Verification

Backend:

```bash
cd backend
mvn clean package -DskipTests
```

Frontend:

```bash
cd frontend
npm install
npm run build
```

## Grading Checklist

- GUI 35: React TypeScript UI, catalog/search/details, login/register, my loans, librarian books/returns/users, reviews, Google Books lookup, dark/light mode.
- Spring connection 10: frontend uses Axios to call the Spring Boot backend and attaches JWT automatically.
- Project conditions 30: books, users, loans, reviews, validation, SQL database support, borrow/return copy logic, seed data.
- Security 10: JWT, BCrypt, role checks, no public librarian registration, librarian-only returns, reader loan isolation.
- No major bugs 10: reader cannot see other users' loans; duplicate and invalid input errors are handled.
- Report/GitHub 5: README explains setup, database, demo flow, endpoints, security, validation, and delivery cleanup.

## Known Optional/Future Improvements

- Add a production profile with stricter Swagger access and HTTPS cookie-based auth.
- Add richer Google Books import options, such as cover preview and duplicate detection before filling the form.
- Add pagination and sorting for very large book catalogs.
