import React from 'react';

const Recipes = () => {
  const recipes = [
    {
      id: 1,
      name: "Chicken Biryani",
      image: "/biryani.jpg",
      prepTime: "30 mins",
      cookTime: "45 mins",
      servings: "4-6",
      ingredients: [
        "2 cups Basmati rice",
        "1 kg chicken",
        "2 onions (sliced)",
        "4 tomatoes",
        "1 cup yogurt",
        "Biryani masala",
        "Saffron",
        "Ghee"
      ],
      instructions: [
        "Marinate chicken with yogurt and spices for 30 minutes",
        "Cook rice until 70% done",
        "Fry onions until golden brown",
        "Layer rice and chicken alternately",
        "Cook on low heat for 20-25 minutes",
        "Serve hot with raita"
      ]
    },
    {
      id: 2,
      name: "Margherita Pizza",
      image: "/pizza.jpg",
      prepTime: "20 mins",
      cookTime: "15 mins",
      servings: "2-3",
      ingredients: [
        "Pizza dough",
        "Tomato sauce",
        "Mozzarella cheese",
        "Fresh basil",
        "Olive oil",
        "Salt and pepper"
      ],
      instructions: [
        "Roll out pizza dough",
        "Spread tomato sauce evenly",
        "Add mozzarella cheese",
        "Bake at 475°F for 12-15 minutes",
        "Add fresh basil",
        "Drizzle with olive oil and serve"
      ]
    },
    {
      id: 3,
      name: "Chicken Pasta",
      image: "/C9.jpg",
      prepTime: "15 mins",
      cookTime: "20 mins",
      servings: "3-4",
      ingredients: [
        "300g pasta",
        "500g chicken breast",
        "2 cups cream",
        "Garlic",
        "Parmesan cheese",
        "Italian herbs",
        "Salt and pepper"
      ],
      instructions: [
        "Cook pasta according to package instructions",
        "Cook chicken with garlic and herbs",
        "Add cream and simmer",
        "Mix with cooked pasta",
        "Add parmesan cheese",
        "Garnish and serve hot"
      ]
    }
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 text-warning">Our Special Recipes</h2>
      
      {recipes.map((recipe, index) => (
        <div key={recipe.id} className="card bg-dark text-white mb-5">
          <div className="row g-0">
            <div className="col-md-4">
              <img 
                src={recipe.image} 
                className="img-fluid rounded-start" 
                alt={recipe.name}
                style={{ height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="col-md-8">
              <div className="card-body p-4">
                <h3 className="card-title text-warning mb-3">{recipe.name}</h3>
                
                <div className="row mb-3">
                  <div className="col-md-4">
                    <p><strong>⏱️ Prep Time:</strong> {recipe.prepTime}</p>
                  </div>
                  <div className="col-md-4">
                    <p><strong>🔥 Cook Time:</strong> {recipe.cookTime}</p>
                  </div>
                  <div className="col-md-4">
                    <p><strong>🍽️ Servings:</strong> {recipe.servings}</p>
                  </div>
                </div>

                <h5 className="text-warning mb-2">Ingredients:</h5>
                <ul>
                  {recipe.ingredients.map((ingredient, idx) => (
                    <li key={idx}>{ingredient}</li>
                  ))}
                </ul>

                <h5 className="text-warning mb-2 mt-3">Instructions:</h5>
                <ol>
                  {recipe.instructions.map((instruction, idx) => (
                    <li key={idx} className="mb-2">{instruction}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Recipes;
