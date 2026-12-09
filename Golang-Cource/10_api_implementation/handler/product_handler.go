// package handler

// import (
// 	"encoding/json"
// 	"go-product-api/models"
// 	"go-product-api/service"
// 	"net/http"
// 	"strconv"
// )

// type ProductHandler struct{
// 	service *service.ProductService
// }

// func NewProductHandler(s *service.ProductService) *ProductHandler{

// 	return &ProductHandler{service: s}
// }





// func (h *ProductHandler) CreateProduct(res http.ResponseWriter, req *http.Request){

// 	defer req.Body.Close()

// 	// check if the req is of correct type
// 	var input models.Product
// 	if err := json.NewDecoder(req.Body).Decode(&input); err != nil {
// 		writeJSON(res, http.StatusBadRequest, map[string]string{
// 			"message": "invalid json body",
// 		})
// 		return
// 	}

// 	// check if the request is of valid schema/ or necessary fields
// 	product, err := h.service.CreateProduct(input)
// 	if err != nil {
// 		writeJSON(res, http.StatusBadRequest, map[string]string{
// 			"message": err.Error(),
// 		})
// 		return
// 	}

// 	// if first two validations are passed then write into the file
// 	writeJSON(res, http.StatusCreated, map[string]any{
// 		"message": "product created",
// 		"product": product,
// 	})
// }


// func (h *ProductHandler) GetAllProducts(res http.ResponseWriter, req *http.Request){
// 	products:= h.service.GetAllProducts()

// 	writeJSON(res, http.StatusOK, map[string]any{
// 		"products": products,
// 	})
// }


// func writeJSON(res http.ResponseWriter, status int, data any) {

// 	res.Header().Set("Content-Type", "application/json")
	
// 	res.WriteHeader(status)
// 	json.NewEncoder(res).Encode(data)
// }

// func (h *ProductHandler) GetProductByID(res http.ResponseWriter, req *http.Request){
// 	idStr:= req.PathValue("id")

// 	id,err:= strconv.Atoi(idStr)
// 	if err != nil{
// 		writeJSON(res , http.StatusBadRequest, map[string]string{
// 			"message": "invalid product id",
// 		})
// 	}

// 	product,err:= h.service.GetProductByID(id)
// 	if err!= nil{
// 		writeJSON(res, http.StatusNotFound, map[string]string{
// 			"message":err.Error(),
// 		})
// 		return
// 	}

// 	writeJSON(res, http.StatusOK, map[string]any{
// 		"product":product,
// 	})


// }


// func (h *ProductHandler) DeleteProduct(res http.ResponseWriter, req *http.Request){
	
// 	idStr:=req.PathValue("id")

// 	id, err:= strconv.Atoi(idStr)
// 	if err !=nil{
// 		writeJSON(res, http.StatusBadRequest, map[string]string{
// 			"message" : "invalid product id",
// 		})
// 		return
// 	}

// 	if err:= h.service.DeleteProduct(id); err != nil{
// 		writeJSON(res, http.StatusNotFound, map[string]string{
// 			"message" : err.Error(),
// 		})
// 		return
// 	}

// 	writeJSON(res, http.StatusOK, map[string]string{
// 		"message": "product deleted!!",
// 	})




// }


// func (h *ProductHandler) UpdateProduct(w http.ResponseWriter, r *http.Request) {
	
// 	defer r.Body.Close()
// 	idStr := r.PathValue("id")
	
// 	id, err := strconv.Atoi(idStr)
// 	if err != nil {
// 		writeJSON(w, http.StatusBadRequest, map[string]string{
// 			"message": "invalid product id",
// 		})
// 		return
// 	}

// 	var input models.Product
// 	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
// 		writeJSON(w, http.StatusBadRequest, map[string]string{
// 			"message": "invalid json body",
// 		})
// 		return
// 	}

// 	product, err := h.service.UpdateProduct(id, input)
// 	if err != nil {
// 		status := http.StatusBadRequest
// 		if err.Error() == "product not found" {
// 			status = http.StatusNotFound
// 		}
// 		writeJSON(w, status, map[string]string{
// 			"message": err.Error(),
// 		})
// 		return
// 	}

// 	writeJSON(w, http.StatusOK, map[string]any{
// 		"message": "product updated",
// 		"product": product,
// 	})
// }

package handler

import (
	"encoding/json"
	"go-product-api/models"
	"go-product-api/service"
	"net/http"
	"strconv"
)

type ProductHandler struct {
	service *service.ProductService
}

func NewProductHandler(s *service.ProductService) *ProductHandler {
	return &ProductHandler{service: s}
}

func (h *ProductHandler) CreateProduct(w http.ResponseWriter, r *http.Request) {
	defer r.Body.Close()

	var input models.Product
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"message": "invalid json body",
		})
		return
	}

	product, err := h.service.CreateProduct(r.Context(), input)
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

func (h *ProductHandler) GetAllProducts(w http.ResponseWriter, r *http.Request) {
	products, err := h.service.GetAllProducts(r.Context())
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]string{
			"message": "failed to fetch products",
		})
		return
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"products": products,
	})
}

func (h *ProductHandler) GetProductByID(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"message": "invalid product id",
		})
		return
	}

	product, err := h.service.GetProductByID(r.Context(), id)
	if err != nil {
		writeJSON(w, http.StatusNotFound, map[string]string{
			"message": err.Error(),
		})
		return
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"product": product,
	})
}

func (h *ProductHandler) UpdateProduct(w http.ResponseWriter, r *http.Request) {
	defer r.Body.Close()

	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"message": "invalid product id",
		})
		return
	}

	var input models.Product
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"message": "invalid json body",
		})
		return
	}

	product, err := h.service.UpdateProduct(r.Context(), id, input)
	if err != nil {
		status := http.StatusBadRequest
		if err.Error() == "product not found" {
			status = http.StatusNotFound
		}
		writeJSON(w, status, map[string]string{
			"message": err.Error(),
		})
		return
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"message": "product updated",
		"product": product,
	})
}

func (h *ProductHandler) DeleteProduct(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"message": "invalid product id",
		})
		return
	}

	if err := h.service.DeleteProduct(r.Context(), id); err != nil {
		writeJSON(w, http.StatusNotFound, map[string]string{
			"message": err.Error(),
		})
		return
	}

	writeJSON(w, http.StatusOK, map[string]string{
		"message": "product deleted",
	})
}

func writeJSON(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}