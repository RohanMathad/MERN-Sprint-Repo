package main

import (
	"fmt"
	"go-product-api/handler"

	"go-product-api/repository"
	"go-product-api/routes"
	"go-product-api/service"
	"net/http"
)

func main() {
	productRepo:= repository.NewProductRepository()


	productService:=service.NewProductService(productRepo)
	productHandler:=handler.NewProductHandler(productService)

	mux := http.NewServeMux()

	routes.RegisterProductRoutes(mux, productHandler)

	fmt.Println("Server running on http://localhost:8080")

	if err := http.ListenAndServe(":8080", mux); err != nil {
		fmt.Println("Server error:", err)
	}
}