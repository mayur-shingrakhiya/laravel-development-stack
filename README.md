# Laravel Dockerized

A complete Docker development environment for Laravel applications with PHP 8.3, MySQL 8.0, Nginx, and Node.js 20.

## 🚀 Features

- **PHP 8.3 FPM** - Latest PHP version with all required extensions
- **MySQL 8.0** - Persistent database storage
- **Nginx** - High-performance web server
- **Node.js 20** - For frontend asset compilation
- **Vite** - Lightning-fast frontend tooling
- **Docker Volumes** - Isolated vendor and node_modules management
- **Hot Module Replacement** - Live reload for frontend changes

## 📋 Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed
- [Node.js](https://nodejs.org/) installed locally (for running npm scripts)
- Git

## 🛠️ Installation

### First Time Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/laravel-dockerized.git
   cd laravel-dockerized
   ```

2. **Run setup command**
   ```bash
   npm run docker:setup
   ```
   
   This command will:
   - Start all Docker containers
   - Install Composer dependencies
   - Install NPM dependencies
   - Generate application key
   - Run database migrations

3. **Access the application**
   - Laravel App: http://localhost:8000
   - Vite Dev Server: http://localhost:5173
   - MySQL: localhost:3306

## 📦 Available Commands

### Daily Development

```bash
# Start containers
npm run docker:up

# Start Vite dev server (run in separate terminal)
npm run docker:dev

# Stop containers (database persists)
npm run docker:down
```

### Management Commands

```bash
# Restart containers
npm run docker:restart

# Fresh start (clean database)
npm run docker:fresh

# Access container bash
npm run docker:bash
```

### Laravel Artisan

```bash
# Run artisan commands
npm run artisan migrate
npm run artisan make:controller UserController
npm run artisan cache:clear
npm run artisan route:list
```

### Composer

```bash
# Install package
npm run composer require package-name

# Update dependencies
npm run composer update
```

## 🗂️ Project Structure

```
laravel-dockerized/
├── docker/
│   └── nginx/
│       └── default.conf       # Nginx configuration
├── Dockerfile                 # PHP container configuration
├── docker-compose.yml         # Docker services configuration
├── package.json              # NPM scripts
└── README.md                 # This file
```

## 🔧 Configuration

### Environment Variables

The `.env` file contains your application configuration:

```env
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=laravel_dockerized
DB_USERNAME=laravel
DB_PASSWORD=
```

### Vite Configuration

Ensure your `vite.config.js` has the correct server settings:

```javascript
export default defineConfig({
    server: {
        host: '0.0.0.0',
        port: 5173,
        strictPort: true,
        hmr: {
            host: 'localhost',
            port: 5173,
        },
    },
});
```

## 📝 Docker Services

| Service | Container Name | Port | Description |
|---------|---------------|------|-------------|
| app | laravel-dockerized-app | 5173 | PHP 8.3 FPM with Node.js |
| nginx | laravel-dockerized-nginx | 8000 | Nginx web server |
| mysql | laravel-dockerized-mysql | 3306 | MySQL 8.0 database |

## 💾 Docker Volumes

- `vendor` - Composer dependencies (isolated from local)
- `node_modules` - NPM packages (isolated from local)
- `mysql_data` - Database persistence

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Check what's using the port
netstat -ano | findstr :8000

# Stop containers and try again
npm run docker:down
npm run docker:up
```

### Permission Issues

```bash
# Rebuild containers
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```

### Clear All Docker Data

```bash
# Remove everything including volumes
docker-compose down -v

# Remove all unused Docker resources
docker system prune -a
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open-sourced software licensed under the [MIT license](LICENSE).

## 👨‍💻 Author

Your Name - Mayur Shingrakhiya

## 🙏 Acknowledgments

- [Laravel](https://laravel.com/)
- [Docker](https://www.docker.com/)
- [Nginx](https://nginx.org/)
- [MySQL](https://www.mysql.com/)
