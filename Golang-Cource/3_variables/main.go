package main

import "fmt"


const myconst = 323

func main() {

	var mystr string = "rohan"
	var price  = 33.33

	const pi = 3.14

	// u can group constants together like this
	const (
		port = 5000
		host = "localhost"
	)

	println(port, host)
	// output: 5000 localhost

	fmt.Println(myconst)
	// output: 323

	fmt.Println(mystr) // output: rohan
	fmt.Println(price)// output: 33.33
}
