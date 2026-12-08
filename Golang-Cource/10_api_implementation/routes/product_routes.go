package routes

import (
	"go-product-api/handler"
	
	"net/http"
)

func RegisterProductRoutes(mux *http.ServeMux, h *handler.ProductHandler) {

	mux.HandleFunc("POST /products", h.CreateProduct)
}