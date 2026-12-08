package service
// basically service folder
import (
	"errors"
	"go-product-api/models"
	"go-product-api/repository"
)



type ProductService struct{
	
	repo *repository.ProductRepository
}

func NewProductService(repo *repository.ProductRepository) *ProductService{

	return &ProductService{repo: repo}
}

func (s *ProductService) CreateProduct(p models.Product) (models.Product, error){

	if p.Name=="" || p.Description=="" || p.Price<=0 || p.ImageURL==""{
		return models.Product{}, errors.New("all product fields are required!!")
	}


	created:= s.repo.Create(p)
	return created, nil
}