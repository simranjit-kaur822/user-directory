let container = document.querySelector('.user-container');
let spinnerContainer = document.querySelector('#spinner-container');
let searchInput = document.querySelector('#searchInput');
let users = []; 

// rendering the data on the page
function renderUsers(users){
    container.innerHTML = ''; // clear the container

    users.forEach(user => {
        let userCard = document.createElement('div'); // create the div
        userCard.classList.add('user-card'); // add the class for styling

        let nameElement = document.createElement('h2'); // create the name content  element
        nameElement.textContent = user.name; // set its content

        let emailElement = document.createElement('p');
        emailElement.textContent = user.email;
        emailElement.style.color = '#6b7280';

        userCard.append(nameElement, emailElement);

        userCard.dataset.phone = user.phone;
        userCard.dataset.website = user.website;
        userCard.dataset.company = user.company.name;

        container.appendChild(userCard);
    });
}

// fetching the data from the API
async function fetchUsers(){
    spinnerContainer.style.display = 'flex';
    try{
        let res = await fetch('https://jsonplaceholder.typicode.com/users'); 
        if(!res.ok){
            throw new Error('Network response was not ok');
        }
        users = await res.json();
        spinnerContainer.style.display = 'none'; 
        renderUsers(users);
    }catch(error){
        spinnerContainer.style.display = 'none'; 
        alert('Something went wrong while fetching users. Please try again later.');
    }
}

// tooggle extra info on click
container.addEventListener('click', (e) =>{
    let clickedCard = e.target.closest('.user-card');
    if(!clickedCard){
            return;
    }

    // closed another card if opened
    let allExtraCard = container.querySelectorAll('.extra-info');
    allExtraCard.forEach(card =>{
        if(!clickedCard.contains(card)){
            card.remove();
        }
    })
    
    // current card 
    let existingInfo = clickedCard.querySelector('.extra-info');
     if(existingInfo){
        existingInfo.remove();
    }else{
        let extraInfo = document.createElement('p');
        extraInfo.classList.add('extra-info');
        extraInfo.textContent = `Phone: ${clickedCard.dataset.phone} | Website: ${clickedCard.dataset.website}  | Company: ${clickedCard.dataset.company}`;
        clickedCard.appendChild(extraInfo);
    }
});


// search functionality
searchInput.addEventListener('input', (e) => {
    let searchItem = e.target.value.toLowerCase();

    let filterUser = users.filter(user =>{
        return user.name.toLowerCase().includes(searchItem) || user.email.toLowerCase().includes(searchItem);
    })

    if(filterUser.length === 0){
        container.innerHTML = '<p class="no-users">No Users Found</p>';
        return;
    }

    renderUsers(filterUser);
})


fetchUsers();