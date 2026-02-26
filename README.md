# my_app_12 NestJS Project

This is a production-ready NestJS project with RBAC, Mail, Notifications, and Winston Logging services.

## Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url> my_app_12
    cd my_app_12
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    Create a `.env` file in the project root based on `.env.example` and fill in your configuration.

    ```bash
    cp .env.example .env
    ```

    **Important:**
    *   `JWT_SECRET` and `JWT_REFRESH_SECRET` should be long, random strings in production.
    *   Configure `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS` for email functionality.

4.  **Run Migrations:**
    This project uses TypeORM migrations. You need to run the initial migration to set up the database schema and seed initial roles.

    ```bash
    npm run migration:run
    ```
    This will create `data/my_app_12.db` and populate it with necessary tables and default roles (ADMIN, MANAGER, VIEWER).

## Running the Application

*   **Development Mode:**
    ```bash
    npm run start:dev
    ```
    The application will watch for file changes and restart automatically.

*   **Production Mode:**
    ```bash
    npm run build
    npm run start:prod
    ```

The application will be available at `http://localhost:3000/api/v1`.

## API Endpoints

*   **Health Check:** `GET /api/v1/health`
*   **Auth:**
    *   `POST /api/v1/auth/register`
    *   `POST /api/v1/auth/login`
    *   `POST /api/v1/auth/refresh`
    *   `POST /api/v1/auth/logout`
    *   `GET /api/v1/auth/profile` (Requires JWT)
*   **Users:**
    *   `GET /api/v1/users` (Requires JWT, ADMIN role)
    *   `GET /api/v1/users/:id` (Requires JWT, ADMIN role)
    *   `PATCH /api/v1/users/:id` (Requires JWT, ADMIN role)
    *   `DELETE /api/v1/users/:id` (Requires JWT, ADMIN role)
*   **Notifications:**
    *   `POST /api/v1/notifications/send` (Requires JWT, ADMIN role)
    *   `GET /api/v1/notifications` (Requires JWT)
    *   `PATCH /api/v1/notifications/:id/read` (Requires JWT)

## Logging

*   **Console Output:** Colorized logs in development.
*   **File Output:**
    *   `./logs/combined.log`: All logs.
    *   `./logs/error.log`: Error-level logs only.
    Logs are rotated daily.

## Mail Templates

Mail templates are located in `src/templates/mail/`.
*   `welcome.hbs`
*   `password-reset.hbs`
*   `notification.hbs` (for generic notifications)
