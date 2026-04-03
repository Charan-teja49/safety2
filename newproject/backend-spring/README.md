# Spring Boot Main Service

## Features
- Product CRUD
- Cart system
- Order placement + order history
- Top selling and top rated products
- 7-day return validation per order item
- MySQL integration
- Layered architecture (Controller, Service, Repository)
- DTO-based REST APIs and global exception handling
- CORS enabled

## Run
1. Update MySQL credentials in `src/main/resources/application.yml`
2. Start MySQL
3. Run:
   ```bash
   mvn spring-boot:run
   ```

API base URL: `http://localhost:8080/api`
Swagger: `http://localhost:8080/swagger-ui.html`
