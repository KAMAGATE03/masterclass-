 let infos = document.querySelector("section");

function search() {

    let textcountry = document.querySelector(".text").value.trim();

    if (textcountry === "") {
        infos.innerHTML = "Veuillez entrer un pays.";
        return;
    }

    let url = "https://restcountries.com/v3.1/name/" + textcountry;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            infos.innerHTML = ""; // vider avant affichage

            const country = data[0];

            const capital = country.capital ? country.capital[0] : "Non disponible";
            const continent = country.continents ? country.continents[0] : "Non disponible";
            const flag = country.flags.svg;
            const name = country.name.common;

            infos.innerHTML = `
                <div class="card">
                    <h2>${name}</h2>

                    <p><strong>Capital :</strong> ${capital}</p>

                    <p><strong>Continent :</strong> ${continent}</p>

                    <div>
                        <strong>Drapeau :</strong><br>
                        <img src="${flag}" width="150">
                    </div>
                </div>
            `;

        })
        .catch(error => {
            infos.innerHTML = "Pays non trouvé ❌";
            console.error(error);
        });
}