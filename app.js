



let recipes = document.querySelector(".recipes")

let r = new XMLHttpRequest()
r.open("GET", "https://dummyjson.com/recipes", true)
r.onload = function () {
    if (r.readyState == 4 && r.status == 200) {
        let response = JSON.parse(r.responseText)
        let recipesData = response.recipes
        recipesData.map((ele) => {
            recipes.innerHTML += `
            <div class="recipe-row">
            <img src="${ele.image}" class="recipe-img">
            <div class="recipe-info">
            <h3>${ele.name}</h3>
            <p> <strong>Ingredients:</strong> ${ele.ingredients}</p>
            </div>
            </div>
            `
        })
    }
}

r.send()

let search = document.querySelector(".search input")

search.addEventListener("input", function () {
    let searchValue = search.value.toLowerCase();
    let recipeRow = document.querySelectorAll(".recipe-row");

    recipeRow.forEach((ele) => {
        let recipeName = ele.querySelector("h3").innerText.toLowerCase();
        if (recipeName.includes(searchValue)) {
            ele.style.display = "flex";
        } else {
            ele.style.display = "none";
        }
    })
})

