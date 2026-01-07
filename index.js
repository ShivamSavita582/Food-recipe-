let food = document.querySelector('.food');

let indian = document.querySelector('#indian');
let canadian = document.querySelector('#canadian');
let american = document.querySelector('#american');
let thai = document.querySelector('#thai');
let british = document.querySelector('#british');
let russion = document.querySelector('#russion');

let recipe ;

const fetchData =async (area) =>{
    const api =await fetch (
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
    );

    const data = await api.json()

  recipe  = data.meals 

  food.innerHTML= recipe.map((meal)=>`
    <div style ="text-align:center">
        <div>
            <img src=${meal.strMealThumb} style="width:220px; border-radius :10px; border:2px solid blue "/>
        </div>
        <h5 style= "margin:10px">${meal.strMeal}</h5>
    </div>`).join("")

};

fetchData('indian')
canadian.addEventListener('click',()=>{
    fetchData('canadian')
})
american.addEventListener('click',()=>{
    fetchData('american')
})
thai.addEventListener('click',()=>{
    fetchData('thai')
})
british.addEventListener('click',()=>{
    fetchData('british')
})
russion.addEventListener('click',()=>{
    fetchData('russion')
})
indian.addEventListener('click',()=>{
    fetchData('indian')
})
   
   