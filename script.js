// 2. ჯავასკრიპტით შევქმნათ img tag, მივანიჭოთ src და ჩავსვათ body-ში
const dynamicImg = document.createElement('img');
dynamicImg.src = "https://fastly.picsum.photos/id/534/1000/800.jpg?hmac=tFbU1nZ2RnQNroI_ToBhH-LFB8KNjyWoc3bVv5G9Wkw";
dynamicImg.style.width = "200px"; // ვიზუალისთვის რომ ძალიან დიდი არ იყოს
dynamicImg.style.display = "block";
dynamicImg.style.margin = "10px 0";
document.body.appendChild(dynamicImg);


// 4.2, 4.3, 4.4, 4.5 & 5. სექცია და ბარათების გენერაცია .map-ის გამოყენებით
const flightListSection = document.getElementById('flight-list');

// ვქმნით HTML სტრინგების მასივს .map-ით
const cardsHTMLArray = results.map(flight => {
    return `
        <div class="flight-card" data-id="${flight.id}">
            <img src="${flight.image}" alt="${flight.location}" class="flight-img">
            <div class="flight-info">
                <span class="flight-location">${flight.location}</span>
                <span class="flight-details">${flight.directFlightsAvailable}, ${flight.price}</span>
            </div>
            <div class="extra-info" style="display: none;">
                ფრენა: ${flight.directFlightsAvailable} | ფასი: ${flight.price}
            </div>
            <div class="flight-buttons">
                <button class="btn btn-details">See more details</button>
                <button class="btn btn-remove">Remove card</button>
            </div>
        </div>
    `;
});

// ერთიანად ჩავსვათ სექციაში
flightListSection.innerHTML = cardsHTMLArray.join('');


// 5. (optional) ღილაკების ფუნქციონალი (Event Listener-ები ჩამატების/append-ის შემდეგ)
const flightCards = document.querySelectorAll('.flight-card');

flightCards.forEach(card => {
    const removeBtn = card.querySelector('.btn-remove');
    const detailsBtn = card.querySelector('.btn-details');
    const extraInfoDiv = card.querySelector('.extra-info');

    // Remove card ღილაკი
    removeBtn.addEventListener('click', () => {
        card.remove();
    });

    // See more details ღილაკი (აჩვენებს/მალავს დამატებით ინფორმაციას)
    detailsBtn.addEventListener('click', () => {
        if (extraInfoDiv.style.display === 'none') {
            extraInfoDiv.style.display = 'block';
        } else {
            extraInfoDiv.style.display = 'none';
        }
    });
});