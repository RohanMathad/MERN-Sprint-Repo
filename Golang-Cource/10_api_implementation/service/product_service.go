package service

import (
	"context"
	"errors"
	"go-product-api/models"
	"go-product-api/repository"
)

type ProductService struct {
	repo *repository.ProductRepository
}

func NewProductService(repo *repository.ProductRepository) *ProductService {
	return &ProductService{repo: repo}
}




func (s *ProductService) CreateProduct(ctx context.Context, p models.Product) (models.Product, error) {

	if p.Name == "" || p.Description == "" || p.Price <= 0 || p.ImageURL == "" {
		return models.Product{}, errors.New("all product fields are required")
	}

	created, err := s.repo.Create(ctx, p)
	if err != nil {
		return models.Product{}, err
	}
	return created, nil
}



func (s *ProductService) GetAllProducts(ctx context.Context) ([]models.Product, error) {

	return s.repo.GetAll(ctx)
}

func (s *ProductService) GetProductByID(ctx context.Context, id int) (models.Product, error) {
	
	product, found, err := s.repo.GetByID(ctx, id)
	if err != nil {
		return models.Product{}, err
	}
	if !found {
		return models.Product{}, errors.New("product not found")
	}
	return product, nil
}

func (s *ProductService) UpdateProduct(ctx context.Context, id int, p models.Product) (models.Product, error) {
	if p.Name == "" || p.Description == "" || p.Price <= 0 || p.ImageURL == "" {
		return models.Product{}, errors.New("all product fields are required")
	}

	updated, found, err := s.repo.Update(ctx, id, p)
	if err != nil {
		return models.Product{}, err
	}
	if !found {
		return models.Product{}, errors.New("product not found")
	}
	return updated, nil
}

func (s *ProductService) DeleteProduct(ctx context.Context, id int) error {
	deleted, err := s.repo.Delete(ctx, id)
	if err != nil {
		return err
	}
	if !deleted {
		return errors.New("product not found")
	}
	return nil
}