# Local Development Setup

## Environment Configuration

1. The project uses environment variables for configuration. A `.env` file has been created in the root directory with the following settings:

```
# Server Configuration
PORT=3000

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=myfirst_app_db
DB_USER=postgres
DB_PASSWORD=postgres

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRATION=40d

# Application Environment
NODE_ENV=development
```

2. Adjust these settings according to your local PostgreSQL setup.

## Database Setup

1. Make sure PostgreSQL is installed and running on your machine.
2. Create a new database:
   ```
   CREATE DATABASE myfirst_app_db;
   ```
3. The application will automatically create the necessary tables when it starts (due to `synchronize: true` in TypeORM config).

## Running the Application

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run start:dev
   ```

3. The API will be available at: http://localhost:3000
4. Swagger documentation is available at: http://localhost:3000/api

## Notes

- The local configuration uses individual database parameters instead of the connection URL string
- SSL is disabled for local development (it's enabled only in production)
- For security, make sure to change the JWT_SECRET in production environments
