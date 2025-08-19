import { useState, useEffect } from 'react';
import { Recipe } from '../types/Recipe';

const useRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);

    fetch('https://api.sampleapis.com/recipes/recipes')
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data as Recipe[]);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { recipes, loading, error };
};

export default useRecipes;
