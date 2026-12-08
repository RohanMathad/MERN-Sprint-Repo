package main

import (
	"fmt"
	"time"
)


func main() {

	i:=5 

	switch i {
	case 1:
		fmt.Println("i is 1") // no need to use break statement in go switch case as it automatically breaks after each case
	case 2:
		fmt.Println("i is 2")
	case 3:
		fmt.Println("i is 3")
	case 4:
		fmt.Println("i is 4")
	case 5:
		fmt.Println("i is 5")
	default: // here the default case is optional in go, and it will be executed if none of the cases match
		fmt.Println("i is not in the range of 1 to 5")
	}


	// multiple condition switch case
	switch time.Now().Weekday() {
	case time.Saturday, time.Sunday:
		fmt.Println("it's weekend")
	default:
		fmt.Println("it's a work day")
	}

	// type switch case
	whoAmI := func(i interface{}) {
		switch i.(type) {
		case int:
			fmt.Println("i am an int")
		case string:
			fmt.Println("i am a string")
		default:
			fmt.Println("i am something else")
		}
	}

	whoAmI(1) // output: i am an int
	whoAmI("hello")// output: i am a string
	whoAmI(true)// output: i am something else

	
}


