
let contacts = [];

// 1. Add New Contact
function addContact() {
    let name = prompt("Enter contact name:");
    let phone = prompt("Enter phone number:");

    let contact = {
        name: name,
        phone: phone
    };

    contacts.push(contact);
    console.log("Contact Added Successfully!");
}

// 2. View All Contacts
function viewContacts() {
    if (contacts.length === 0) {
        console.log("No contacts found!");
    } else {
        console.log("===== ALL CONTACTS =====");

        for (let i = 0; i < contacts.length; i++) {
            console.log((i + 1) + ". Name: " + contacts[i].name);
            console.log("   Phone: " + contacts[i].phone);
        }
    }
}

// 3. Search Contact
function searchContact() {
    let searchName = prompt("Enter contact name to search:");

    let foundContact = contacts.find(function(contact) {
        return contact.name.toLowerCase() === searchName.toLowerCase();
    });

    if (foundContact) {
        console.log("Name: " + foundContact.name);
        console.log("Phone: " + foundContact.phone);
    } else {
        console.log("Contact Not Found!");
    }
}

// 4. Remove Contact
function removeContact() {
    let removeName = prompt("Enter contact name to remove:");

    let index = contacts.findIndex(function(contact) {
        return contact.name.toLowerCase() === removeName.toLowerCase();
    });

    if (index !== -1) {
        contacts.splice(index, 1);
        console.log("Contact Removed Successfully!");
    } else {
        console.log("Contact Not Found!");
    }
}

// 5. Main Menu
let choice;

while (choice !== "5") {
    choice = prompt(
        "===== CONTACT MANAGEMENT SYSTEM =====\n" +
        "1. Add New Contact\n" +
        "2. View All Contacts\n" +
        "3. Search Contact\n" +
        "4. Remove Contact\n" +
        "5. Exit\n\n" +
        "Enter your choice:"
    );

    switch (choice) {
        case "1":
            addContact();
            break;

        case "2":
            viewContacts();
            break;

        case "3":
            searchContact();
            break;

        case "4":
            removeContact();
            break;

        case "5":
            console.log("Exiting Contact Management System...");
            break;

        default:
            console.log("Invalid choice! Please try again.");
    }
}
