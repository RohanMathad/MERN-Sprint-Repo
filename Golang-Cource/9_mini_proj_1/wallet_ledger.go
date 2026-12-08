package main

import (
	"fmt"
	"strings"
	"unicode/utf8"
)

const (
	TxDeposit = iota + 1
	TxWithdraw
	TxCheck
	TxHistory
	TxCategories
	TxSearch
	TxExit
)

const (
	StatusOk = iota
	StatusInvalidAmount
	StatusInsufficientFunds
)

func newTxIdGenerator() func() int {
	id := 0
	return func() int {
		id++
		return id
	}
}

func deposit(balance *float64, amount float64) (float64, bool) {
	if amount <= 0 {
		return *balance, false
	}
	*balance += amount
	return *balance, true
}

func withdraw(balance *float64, amount float64) (float64, bool) {
	if amount <= 0 || amount > *balance {
		return *balance, false
	}
	*balance -= amount
	return *balance, true
}

func printStatus(code int) {
	switch code {
	case StatusOk:
		fmt.Println("Status: succeess")
	case StatusInvalidAmount:
		fmt.Println("Status failed, amount must be greater than 0")
	case StatusInsufficientFunds:
		fmt.Println("Status: Failed, insufficient funds")
	}
}

func recordTransaction(txs []string, entry string) []string {
	txs = append(txs, entry)
	fmt.Printf("[Slice Debug] len: %d | cap: %d\n", len(txs), cap(txs))
	return txs
}

func cleanCategory(cat string) string {
	return strings.ToLower(strings.TrimSpace(cat))
}

func main() {
	var balance float64
	txCount := 0

	nextTxID := newTxIdGenerator()

	var transactions []string
	categoryTotals := make(map[string]float64)

	defer func() {
		fmt.Println("\n==== SESSION SUMMARY ====\n")
		fmt.Printf("Total successful transactions: %d\n", txCount)
		fmt.Printf("Final amt balance %.2f\n", balance)
		fmt.Println("=======================================")
	}()

	fmt.Println("Welcome to the CLI Wallet")

	for {
		fmt.Println("\n1. Deposit | 2. Withdraw | 3. Check Balance | 4. History | 5. Category Totals | 6. Search | 7. Exit")
		fmt.Print("Choose an option: ")

		var choice int
		fmt.Scan(&choice)

		switch choice {
		case TxDeposit:
			var amount float64
			var category string

			fmt.Print("Enter deposit amount: ")
			fmt.Scan(&amount)
			fmt.Print("Enter category (one word, e.g. salary, refund): ")
			fmt.Scan(&category)

			category = cleanCategory(category)

			if newBal, ok := deposit(&balance, amount); ok {
				txCount++
				entry := fmt.Sprintf("[TX #%d] DEPOSIT %.2f | Category: %s | Balance: %.2f", nextTxID(), amount, category, newBal)
				fmt.Println(entry)

				transactions = recordTransaction(transactions, entry)

				if existing, exists := categoryTotals[category]; exists {
					categoryTotals[category] = existing + amount
				} else {
					categoryTotals[category] = amount
				}

				printStatus(StatusOk)
			} else {
				printStatus(StatusInvalidAmount)
			}

		case TxWithdraw:
			var amount float64
			var category string
			fmt.Print("Enter withdrawal amount: ")
			fmt.Scan(&amount)

			if amount <= 0 {
				printStatus(StatusInvalidAmount)
				break
			}

			fmt.Print("Enter category (one word, e.g. food, rent, ☕coffee): ")
			fmt.Scan(&category)

			category = cleanCategory(category)

			if newBal, ok := withdraw(&balance, amount); ok {
				txCount++
				entry := fmt.Sprintf("[TX #%d] WITHDRAW %.2f | Category: %s | Balance: %.2f", nextTxID(), amount, category, newBal)
				fmt.Println(entry)

				transactions = recordTransaction(transactions, entry)

				if existing, exists := categoryTotals[category]; exists {
					categoryTotals[category] = existing + amount
				} else {
					categoryTotals[category] = amount
				}

				printStatus(StatusOk)
			} else {
				printStatus(StatusInsufficientFunds)
			}

		case TxCheck:
			fmt.Printf("current balance: %.2f\n", balance)

		case TxHistory:
			if len(transactions) == 0 {
				fmt.Println("No transactions yet.")
				break
			}
			fmt.Println("\n--- Transaction History ---")
			for _, tx := range transactions {
				fmt.Println(tx)
			}
		
		case TxCategories:
			if len(categoryTotals) == 0 {
				fmt.Println("No categories recorded yet.")
				break
			}
			fmt.Println("\n--- Category Totals (Order is randomized by Go!) ---")
			for cat, total := range categoryTotals {
				fmt.Printf("%s -> %.2f\n", cat, total)
			}

		case TxSearch:
			var keyword string
			fmt.Print("Enter search keyword (try an emoji too like ☕): ")
			fmt.Scan(&keyword)

			keyword = cleanCategory(keyword)

			fmt.Printf("[UTF-8 Check] '%s' -> Bytes: %d | Characters (Runes): %d\n",
				keyword, len(keyword), utf8.RuneCountInString(keyword))

			found := false
			for _, tx := range transactions {
				if strings.Contains(strings.ToLower(tx), keyword) {
					fmt.Println("Match:", tx)
					found = true
				}
			}
			if !found {
				fmt.Println("No matching transactions found.")
			}

		case TxExit:
			fmt.Println("Exiting ledger...")
			return

		default:
			fmt.Println("invalid option pl choose btw 1 to 4")
		}

	}

}
