
const form = document.querySelector('form');

const subjectSelect = form.elements.subject;

const status = document.querySelector('#status');

const tableBody = document.querySelector('#results tbody');

const searchButton = form.querySelector('[type="submit"]');


// Exercise 5: Load the subjects from PHP

async function loadSubjects() {

    const response = await fetch('subjects.php');

    if (!response.ok) {
        throw new Error('Could not load subjects');
    }

    const subjects = await response.json();

    subjects.forEach(function(subject) {

        const option = document.createElement('option');

        option.value = subject.id;

        option.textContent = subject.name;

        subjectSelect.appendChild(option);

    });
}


// Exercise 6 and 7: Search for books

async function searchBooks() {

    const params = new URLSearchParams(new FormData(form));

    searchButton.disabled = true;

    status.textContent = 'Searching…';

    try {

        const response = await fetch(`books.php?${params}`);

        if (!response.ok) {
            throw new Error('Could not load books');
        }

        const books = await response.json();

        // Clear the old results

        tableBody.replaceChildren();

        // Display each book

        books.forEach(function(book) {

            const row = document.createElement('tr');

            const values = [
                book.title,
                book.author,
                book.year,
                book.subject,
                `${book.available} of ${book.copies}`
            ];

            values.forEach(function(value, index) {

                const cell = document.createElement('td');

                cell.textContent = value;

                if (index === 4 && Number(book.available) === 0) {
                    cell.classList.add('out');
                }

                row.appendChild(cell);

            });

            tableBody.appendChild(row);

        });

        // Display the number of books found

        if (books.length === 0) {

            status.textContent = 'No books match your search.';

        } else if (books.length === 1) {

            status.textContent = '1 book found.';

        } else {

            status.textContent = `${books.length} books found.`;

        }

    } catch (error) {

        console.error(error);

        tableBody.replaceChildren();

        status.textContent = "Couldn't load the books. Please try again.";

    } finally {

        searchButton.disabled = false;

    }
}


// Search when the form is submitted

form.addEventListener('submit', function(event) {

    event.preventDefault();

    searchBooks();

});


// Exercise 7: Automatic filtering

const availableCheckbox = form.elements.available;

subjectSelect.addEventListener('change', searchBooks);

availableCheckbox.addEventListener('change', searchBooks);


// Load subjects and display all books when the page opens

loadSubjects().catch(console.error);

searchBooks();
