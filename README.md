Microservices Auth (MongoDB + Redis) Example

Services:
- user-service (port 5000)
- product-service (port 3000)
- order-service (port 4000)
- mongo (port 27017)
- redis (port 6379)

Run with Docker Compose:
```
docker-compose up --build
```

Flow:
1. Register user: POST /users/register (user-service)
2. Login: POST /users/login -> get token
3. Create product: POST /products (authenticated)
4. Get products: GET /products (cached in Redis)
5. Create order: POST /orders (authenticated) - order-service validates product by calling product-service

Notes:
- Product list is cached for 60 seconds in Redis under key 'products'.
- Creating a product invalidates the products cache.
- Services use their own MongoDB databases (usersdb, productsdb, ordersdb).
