import { useState, useCallback } from 'react';
import { Recipe } from '../types/recipe.types';
import { RecipeService } from '../services/RecipeService';

export function useRecipe() {
  const [recipes, setRecipes] = useState<Recipe[]>(() => RecipeService.getRecipes());

  const refreshRecipes = useCallback(() => {
    setRecipes(RecipeService.getRecipes());
  }, []);

  const saveRecipe = (recipe: Recipe) => {
    RecipeService.saveRecipe(recipe);
    refreshRecipes();
  };

  const duplicateRecipe = (id: string) => {
    RecipeService.duplicateRecipe(id);
    refreshRecipes();
  };

  const deleteRecipe = (id: string) => {
    RecipeService.deleteRecipe(id);
    refreshRecipes();
  };

  return {
    recipes,
    refreshRecipes,
    saveRecipe,
    duplicateRecipe,
    deleteRecipe,
  };
}