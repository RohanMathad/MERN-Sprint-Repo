package main

import (
	"fmt"
	"time"
)

const ServerPort = 8080
const AppName = "MyApp"

var globalCounter = 0 

func main() {
	
	user := struct{ Name string }{ Name: "John" }
	
	startTime := time.Now()


	fmt.Println(AppName, "started on port", ServerPort)
	fmt.Println("User:", user.Name, "at", startTime)
}