const form = document.querySelector('form');

const subjectSelect = form.elements.subject;

// Load the subjects from PHP

async function loadSubjects() {

    const response = await fetch('subjects.php');

    if (!response.ok) {
        throw new Error('Could not load subjects');
    }

    const subjects = await response.json();

    subjects.forEach(function(subject) {

        const option = document.createElement('option');

        option.value = subjec
        option.textContent = subject.name;

        subjectSelect.appendChild(option);

    });
}                                                                        dwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww

loadSubjects().catch(console.error);