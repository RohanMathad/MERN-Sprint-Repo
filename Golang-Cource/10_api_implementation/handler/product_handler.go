package handler

import (
	"encoding/json"
	"go-product-api/models"
	"go-product-api/service"
	"net/http"
)

type ProductHandler struct{
	service *service.ProductService
}

func NewProductHandler(s *service.ProductService) *ProductHandler{

	return &ProductHandler{service: s}
}

func (h *ProductHandler) CreateProduct(w http.ResponseWriter, r *http.Request){

	defer r.Body.Close()

	var input models.Product
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"message": "invalid json body",
		})
		return
	}

	product, err := h.service.CreateProduct(input)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"message": err.Error(),
		})
		return
	}

	writeJSON(w, http.StatusCreated, map[string]any{
		"message": "product created",
		"product": product,
	})
}

func writeJSON(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}