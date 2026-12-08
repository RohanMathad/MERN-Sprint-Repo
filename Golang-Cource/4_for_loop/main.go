package main

import "fmt"

func main() {
	// in go we have for loop which is similar to other languages

	//to implement a for loop we use the following syntax
	for i:= 0; i < 10; i++ {
		fmt.Println(i)
	}

	// we can also use for loop to iterate over arrays and slices
	myarr := []int{1, 2, 3, 4, 5}

	for i := 0; i < len(myarr); i++ {
		fmt.Println(myarr[i])
	}

	// we can also use for loop to iterate over maps
	mymap := map[string]int{"a": 1, "b": 2, "c": 3}

	for key, value := range mymap {
		fmt.Println(key, value)
	}

	// we can also use for loop to iterate over strings
	mystr := "hello"

	for i := 0; i < len(mystr); i++ {
		fmt.Println(string(mystr[i]))
	}

	// we can also use for loop to iterate over channels
	mychan := make(chan int, 5)

	for i := 0; i < 5; i++ {
		mychan <- i
	}

	close(mychan)

	for value := range mychan {
		fmt.Println(value)
	}

	// we can also implement while loop using for loop in go
	i := 0

	for i < 10 {
		fmt.Println(i)
		i++
	}

}
