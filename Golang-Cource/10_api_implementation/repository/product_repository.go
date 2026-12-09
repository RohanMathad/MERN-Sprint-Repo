//package repository

// import "go-product-api/models"



// type ProductRepository struct{
// 	products []models.Product
// 	nextId int
// }

// func NewProductRepository() *ProductRepository{

// 	return &ProductRepository{
		
// 		products: []models.Product{},
// 		nextId: 1,
// 	}
// }




// func (r *ProductRepository) Create(p models.Product) models.Product{

// 	p.ID = r.nextId

// 	r.nextId++
// 	r.products = append(r.products, p)
// 	return p
// }

// func (r *ProductRepository) GetAll() []models.Product {
// 	return r.products
// }

// func (r *ProductRepository) GetByID(id int) (models.Product, bool){
// 	//(index, element)
// 	for _,p:=range r.products{
// 		if p.ID ==id{
// 			return p, true
// 		}
// 	}
// 	return models.Product{}, false
// }


// func (r *ProductRepository) Delete(id int) bool{
// 	for i, p:=range r.products{
// 		if p.ID==id{
// 			r.products=append(r.products[:i], r.products[i+1:]...)
// 			return true
// 		}
// 	}
// 	return false
// }

// func (r *ProductRepository) Update(id int, updated models.Product) (models.Product, bool){
// 	for i,p:=range r.products{
// 		if p.ID==id{
// 			updated.ID=id
// 			r.products[i]=updated
// 			return updated, true
// 		}
// 	}
// 	return models.Product{}, false
// } 


package repository

import (
	"context"
	"errors"
	"go-product-api/models"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type ProductRepository struct {
	db *pgxpool.Pool
}

func NewProductRepository(db *pgxpool.Pool) *ProductRepository {
	return &ProductRepository{db: db}
}

func (r *ProductRepository) Create(ctx context.Context, p models.Product) (models.Product, error) {
	query := `
		INSERT INTO products (name, description, price, stock, image_url)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id
	`
	err := r.db.QueryRow(ctx, query, p.Name, p.Description, p.Price, p.Stock, p.ImageURL).Scan(&p.ID)
	return p, err
}

func (r *ProductRepository) GetAll(ctx context.Context) ([]models.Product, error) {
	query := `SELECT id, name, description, price, stock, image_url FROM products ORDER BY id`
	rows, err := r.db.Query(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	products := []models.Product{}
	for rows.Next() {
		var p models.Product
		if err := rows.Scan(&p.ID, &p.Name, &p.Description, &p.Price, &p.Stock, &p.ImageURL); err != nil {
			return nil, err
		}
		products = append(products, p)
	}
	return products, rows.Err()
}

func (r *ProductRepository) GetByID(ctx context.Context, id int) (models.Product, bool, error) {
	query := `SELECT id, name, description, price, stock, image_url FROM products WHERE id = $1`
	var p models.Product
	err := r.db.QueryRow(ctx, query, id).Scan(&p.ID, &p.Name, &p.Description, &p.Price, &p.Stock, &p.ImageURL)
	if errors.Is(err, pgx.ErrNoRows) {
		return models.Product{}, false, nil // Not found, not a DB crash
	}
	if err != nil {
		return models.Product{}, false, err
	}
	return p, true, nil
}

func (r *ProductRepository) Update(ctx context.Context, id int, p models.Product) (models.Product, bool, error) {
	query := `
		UPDATE products
		SET name = $1, description = $2, price = $3, stock = $4, image_url = $5
		WHERE id = $6
	`
	cmdTag, err := r.db.Exec(ctx, query, p.Name, p.Description, p.Price, p.Stock, p.ImageURL, id)
	if err != nil {
		return models.Product{}, false, err
	}
	if cmdTag.RowsAffected() == 0 {
		return models.Product{}, false, nil // ID didn't exist
	}
	p.ID = id
	return p, true, nil
}

func (r *ProductRepository) Delete(ctx context.Context, id int) (bool, error) {
	cmdTag, err := r.db.Exec(ctx, `DELETE FROM products WHERE id = $1`, id)
	if err != nil {
		return false, err
	}
	return cmdTag.RowsAffected() > 0, nil
}