class BankAccount {
  constructor(owner, balance = 0) {
    this.owner = owner;
    this.balance = balance;
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Deposit amount must be positive.");
    }
    this.balance += amount;
    return this.balance;
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be positive.");
    }
    if (amount > this.balance) {
      throw new Error("Insufficient funds.");
    }
    this.balance -= amount;
    return this.balance;
  }
}

class SavingsAccount extends BankAccount {
  constructor(owner, balance = 0, interestRate = 0.04) {
    super(owner, balance);
    this.interestRate = interestRate;
  }

  addInterest() {
    const interest = this.balance * this.interestRate;
    this.balance += interest;
    return interest;
  }
}

const account = new BankAccount("Asha", 1000);
console.log(account.deposit(500)); // 1500
console.log(account.withdraw(200)); // 1300

try {
  account.withdraw(5000);
} catch (err) {
  console.log("Error:", err.message); // Error: Insufficient funds.
}

console.log(`${account.owner} has Rs. ${account.balance}`); // Asha has Rs. 1300

const savings = new SavingsAccount("Ravi", 10000);
console.log(`Interest added: ${savings.addInterest()}`); // Interest added: 400
console.log(`${savings.owner} has Rs. ${savings.balance}`); // Ravi has Rs. 10400
console.log(savings instanceof BankAccount); // true