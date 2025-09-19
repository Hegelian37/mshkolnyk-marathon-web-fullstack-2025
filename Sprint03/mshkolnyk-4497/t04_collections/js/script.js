/* I don't understand what the task is even about,
so please un-comment all the code-related lines to
get some working code with all the test-cases. How
do I actually do the output without all the proper
logger functions for some peculiar cases, smh?! */

// Guest List (Class Set)
class GuestList {
    constructor() {
        this.guests = new Set();
    }

    addGuest(name) {
        if (this.guests.has(name)) {
            return "This name is already present.";
        }
        this.guests.add(name);
        return `${name} has been added to the guest list.`;
    }

    removeGuest(name) {
        this.guests.delete(name);
    }

    isInvited(name) {
        return this.guests.has(name);
    }
}

// Menu (Class Map)
class Menu {
    constructor() {
        this.dishes = new Map();
    }

    addDish(name, price) {
        this.dishes.set(name, price);
    }

    removeDish(name) {
        this.dishes.delete(name);
    }

    showMenu() {
        if (this.dishes.size === 0) {
            // console.log("Current Menu:\nEMPTY."); // uncomment when testing
        }
        else {
            // console.log("Current Menu:\n"); // uncomment when testing
            // this.dishes.forEach((price, name) => console.log(`${name}: $${price.toFixed(2)}`)); // uncomment when testing
        }
    }

    clearMenu() {
        this.dishes.clear();
        // console.log("Menu has been cleared."); // uncomment when testing
    }
}

// Bank Vault (Class Map)
class BankVault {
    constructor() {
        this.vault = new Map();
    }

    addVault(credential, content) {
        this.vault.set(credential, content);
    }

    getVaultContent(credential) {
        if (this.vault.size === 0) return "Vault is EMPTY."; 
        return this.vault.get(credential) || "Invalid credentials.";
    }

    removeVault(credential) {
        this.vault.delete(credential);
    }

    clearVault() {
        this.vault.clear();
        // console.log("Bank vault has been emptied."); // uncomment when testing
    }
}

// Coin Collection (Class Set)
class CoinCollection {
    constructor() {
        this.coins = new Set();
    }

    addCoin(coin) {
        this.coins.add(coin);
    }

    hasCoin(coin) {
        if (this.coins.has(coin)) {
            return `${coin} is present.`;
        }
        return `${coin}? No such coin.`;
    }

    removeCoin(coin) {
        this.coins.delete(coin);
    }

    showCoins() {
        if (this.coins.size === 0) {
            // console.log("Coin Collection: EMPTY."); // uncomment when testing
        }
        else {
            // console.log("Coin Collection:", [...this.coins]); // uncomment when testing
        }
    }

    clearCollection() {
        this.coins.clear();
        // console.log("Coin collection has been cleared."); // uncomment when testing
    }
}

// TEST CASES
/* // uncomment when testing

const guestList = new GuestList();
console.log("\nGuest List");
console.log(guestList.addGuest("Alice"));
console.log(guestList.addGuest("Bob"));
console.log(guestList.addGuest("Kevin"));
console.log(guestList.addGuest("Mike"));
console.log(guestList.addGuest("Charlie"));
guestList.removeGuest("Charlie");
console.log(guestList.addGuest("Bob")); // Should indicate Bob is already in the list

const menu = new Menu();
console.log("\nMenu");
menu.addDish("Pasta", 12.99);
menu.addDish("Pizza", 9.99);
menu.addDish("Salad", 7.49);
menu.addDish("Burger", 10.99);
menu.addDish("Borsch", 8.99);
menu.showMenu();
menu.removeDish("Salad");
menu.showMenu();
menu.clearMenu();
menu.showMenu();

const bankVault = new BankVault();
console.log("\nBank Vault");
bankVault.addVault("safe123", "Gold Coins");
bankVault.addVault("vault999", "Secret Documents");
bankVault.addVault("pass200", "Silver Coins");
bankVault.addVault("mku1799", "Valuable Documents");
bankVault.addVault("stuff208", "Money");
console.log(bankVault.getVaultContent("safe123"));
console.log(bankVault.getVaultContent("vault999"));
console.log(bankVault.getVaultContent("wrongPass"));
bankVault.removeVault("safe123");
console.log(bankVault.getVaultContent("safe123"));

const coinCollection = new CoinCollection();
console.log("\nCoin Collection");
coinCollection.addCoin("Silver Dollar");
coinCollection.addCoin("Old British Coin");
coinCollection.addCoin("Spanish Golden Coin");
coinCollection.addCoin("Rare Distorted Quarter");
coinCollection.addCoin("Ancient Roman Coin");
coinCollection.showCoins();
console.log(coinCollection.hasCoin("Silver Dollar"));
console.log(coinCollection.hasCoin("Platinum Coin"));
coinCollection.removeCoin("Silver Dollar");
coinCollection.showCoins();

*/
