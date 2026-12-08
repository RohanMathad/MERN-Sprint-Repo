package main

import "fmt"


func main() {
	// in go we have if else statements which is similar to other languages

	// to implement if else statement we use the following syntax
	if true {
		fmt.Println("this is true")
	} else {
		fmt.Println("this is false")
	}


	// we can also declare variables inside if else statement
	if age := 18; age >= 18 {
		fmt.Println("you are an adult")
	} else if age >= 13  {
		fmt.Println("you are a teenager")
	} else {
		fmt.Println("you are a child")
	}
}
