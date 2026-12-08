package repository

import "go-product-api/models"


type ProductRepository struct{
	products []models.Product
	nextId int
}

func NewProductRepository() *ProductRepository{

	return &ProductRepository{
		
		products: []models.Product{},
		nextId: 1,
	}
}

func (r *ProductRepository) Create(p models.Product) models.Product{

	p.ID = r.nextId

	r.nextId++
	r.products = append(r.products, p)
	return p
}