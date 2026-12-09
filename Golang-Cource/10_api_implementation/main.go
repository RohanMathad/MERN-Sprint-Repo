// package main

// import (
// 	"fmt"
// 	"go-product-api/handler"

// 	"go-product-api/repository"
// 	"go-product-api/routes"
// 	"go-product-api/service"
// 	"net/http"
// )

// func main() {

// 	productRepo:= repository.NewProductRepository()
// 	productService:=service.NewProductService(productRepo)
// 	productHandler:=handler.NewProductHandler(productService)



// 	mux := http.NewServeMux()
// 	routes.RegisterProductRoutes(mux, productHandler)

// 	fmt.Println("Server running on http://localhost:8080")
// 	if err := http.ListenAndServe(":8080", mux); err != nil {
// 		fmt.Println("Server error:", err)
// 	}
// }

package main

import (
	"context"
	"fmt"
	"log"
	"net/http"

	"github.com/jackc/pgx/v5/pgxpool"
	"go-product-api/handler"
	"go-product-api/repository"
	"go-product-api/routes"
	"go-product-api/service"
)

func main() {

	dbURL := "postgres://postgres:root@localhost:5432/go_product_api"

	db, err := pgxpool.New(context.Background(), dbURL)
	if err != nil {
		log.Fatal("Unable to connect to DB:", err)
	}
	defer db.Close()

	// Verify PostgreSQL is reachable before starting the server
	if err := db.Ping(context.Background()); err != nil {
		log.Fatal("DB ping failed:", err)
	}
	fmt.Println("Connected to PostgreSQL!")

	productRepo := repository.NewProductRepository(db)
	productService := service.NewProductService(productRepo)
	productHandler := handler.NewProductHandler(productService)

	mux := http.NewServeMux()
	routes.RegisterProductRoutes(mux, productHandler)

	fmt.Println("Server running on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", mux))
}