# Poultry Labs Dashboard - Django Backend

## Project Structure

This Django REST Framework backend provides APIs for the Poultry Labs Dashboard frontend.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Configure Environment Variables**
   - Copy `.env.example` to `.env` (if exists)
   - Update database credentials and other settings

3. **Run Migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **Create Superuser**
   ```bash
   python manage.py createsuperuser
   ```

5. **Run Development Server**
   ```bash
   python manage.py runserver
   ```

## Apps Structure

- **apps/common**: Shared models (Farm, Contact, Veterinarian)
- **apps/accounts**: User authentication and profiles
- **apps/clinic**: Appointments and requests management
- **apps/lab**: Sample and test result management
- **apps/inventory**: Inventory items with hierarchical structure
- **apps/accounting**: Transactions and payments
- **apps/tracing**: Sample workflow tracking
- **apps/notifications**: User notifications

## API Endpoints

API endpoints will be available at `/api/` once views and serializers are implemented.

## Database

PostgreSQL is configured as the default database. Update settings.py or .env file with your database credentials.

## Authentication

JWT (JSON Web Tokens) authentication is configured using `djangorestframework-simplejwt`.

## Next Steps

1. Create serializers for all models
2. Create viewsets and API views
3. Configure URL routing
4. Add pagination and filtering
5. Create summary/statistics endpoints
6. Add validation and error handling
7. Set up Django admin for all models
