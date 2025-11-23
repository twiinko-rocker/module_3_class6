const form = document.getElementById('commentForm');
const commentInput = document.getElementById('commentInput');
const commentContainer = document.getElementById('commentContainer');

form.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent form submission

    const text = commentInput.value.trim(); // Get input value and trim whitespace
    if (text === '') return; // Do not add empty comments

    const comment = document.createElement('section');
    comment.classList.add('comment');

    const date = new Date();

    const formattedDate = date.toLocaleString('es-mx', {
        dateStyle: 'short',
        timeStyle: 'short',
    })

    comment.innerHTML = `
        <p>${text}</p>
        <small>${formattedDate}</small>
        <button class="delete-btn">x</button>
    `;

    commentContainer.prepend(comment); // Add new comment at the top

    commentInput.value = ''; // Clear input field

    const deletBtn = comment.querySelector('.delete-btn');
    deletBtn.addEventListener('click', function () {
        comment.remove();
    });
})

