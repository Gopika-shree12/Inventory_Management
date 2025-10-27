# Deployment Guide

This guide covers various deployment options for the Smart Inventory Manager application.

## 🚀 Quick Deploy Options

### Frontend Deployment

#### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure build settings:
   ```
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```
3. Add environment variables in Vercel dashboard:
   ```
   VITE_API_BASE_URL=https://your-backend-url.com
   ```

#### Netlify

1. Connect your GitHub repository to Netlify
2. Configure build settings:
   ```
   Build command: npm run build
   Publish directory: dist
   ```
3. Add environment variables in Netlify dashboard

#### Manual Build & Deploy

```bash
cd frontend
npm install
npm run build
# Upload the 'dist' folder to your hosting provider
```

### Backend Deployment

#### Docker (Recommended)

Create a `Dockerfile` in the backend directory:

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8002

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8002"]
```

Build and run:

```bash
cd backend
docker build -t inventory-backend .
docker run -p 8002:8002 inventory-backend
```

#### Railway

1. Connect your GitHub repository to Railway
2. Add environment variables for database connection
3. Railway will auto-detect Python and deploy

#### Heroku

1. Install Heroku CLI
2. Create `Procfile` in backend directory:
   ```
   web: uvicorn main:app --host 0.0.0.0 --port $PORT
   ```
3. Deploy:
   ```bash
   heroku create your-app-name
   git push heroku main
   ```

### Database Deployment

#### PlanetScale (MySQL)

1. Create a PlanetScale account
2. Create a new database
3. Get connection string
4. Update backend environment variables

#### Railway MySQL

1. Add MySQL service in Railway
2. Use provided connection details in backend

#### AWS RDS

1. Create RDS MySQL instance
2. Configure security groups
3. Update backend with RDS connection details

## 🐳 Docker Compose (Full Stack)

Create `docker-compose.yml` in project root:

```yaml
version: "3.8"
services:
  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    environment:
      - VITE_API_BASE_URL=http://localhost:8002
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "8002:8002"
    environment:
      - DB_HOST=db
      - DB_USER=root
      - DB_PASSWORD=password
      - DB_NAME=inventory_management
    depends_on:
      - db

  db:
    image: mysql:8.0
    environment:
      - MYSQL_ROOT_PASSWORD=password
      - MYSQL_DATABASE=inventory_management
    volumes:
      - mysql_data:/var/lib/mysql
    ports:
      - "3306:3306"

volumes:
  mysql_data:
```

Run with: `docker-compose up -d`

## 🔧 Environment Configuration

### Production Environment Variables

#### Frontend (.env.production)

```env
VITE_API_BASE_URL=https://your-production-api.com
VITE_APP_NAME="Smart Inventory Manager"
VITE_DEBUG_MODE=false
```

#### Backend (.env)

```env
DB_HOST=your-db-host
DB_PORT=3306
DB_NAME=inventory_management
DB_USER=your-db-user
DB_PASSWORD=your-secure-password
API_HOST=0.0.0.0
API_PORT=8002
DEBUG=False
FRONTEND_URL=https://your-frontend-domain.com
```

## 📊 Monitoring & Analytics

### Error Tracking

Consider integrating:

- Sentry for error tracking
- LogRocket for user session recording
- Google Analytics for usage tracking

### Performance Monitoring

- Use Lighthouse CI for performance monitoring
- Set up uptime monitoring for your API endpoints

## 🔐 Security Considerations

### Production Checklist

- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Use environment variables for secrets
- [ ] Set up database backups
- [ ] Configure rate limiting
- [ ] Enable security headers
- [ ] Regular dependency updates

### SSL/TLS

Most hosting providers (Vercel, Netlify) provide SSL certificates automatically.
For custom domains, consider Let's Encrypt or CloudFlare.

## 🚦 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production
on:
  push:
    branches: [main]

jobs:
  test-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: "18"

      - name: Install dependencies
        run: |
          cd frontend
          npm install

      - name: Run tests
        run: |
          cd frontend
          npm run test

      - name: Build
        run: |
          cd frontend
          npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📱 Mobile Considerations

The application is responsive and works well on mobile devices. For a native mobile experience, consider:

- Progressive Web App (PWA) configuration
- React Native conversion
- Capacitor for hybrid mobile apps

## 🌐 CDN & Performance

### Recommendations

- Use Vercel's Edge Network or CloudFlare CDN
- Enable gzip compression
- Optimize images and assets
- Implement lazy loading for components

## 🔄 Database Migrations

For production deployments, ensure:

1. Database schema is properly migrated
2. Sample data is loaded if needed
3. Backup existing data before updates

Remember to test your deployment in a staging environment before going to production!
