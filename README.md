# Recipe Table Instructions

## Overview
You're provided with a table initialized with one hardcoded recipe record. Each record in this table contains the following details of a specific recipe:
- Id
- Title
- Course
- Cuisine
- Calories
- Photo Url

## Resources

- **hooks/useRecipes**: A custom hook that fetches the recipe records through an API call.
- **types/Recipe.ts**: Contains the type definition of the recipe records that are returned from the API.
- **components/RecipeTable.tsx**: This component is responsible for rendering the table of recipes. It utilizes the `useRecipes` hook to fetch the recipe data and displays it.

## Coding Challenge Implementation Requirements

1. **Populate Table**: Integrate the records returned from the `useRecipes` hook to fill the table.
2. **Calories Formatting**: Round calories to the nearest 10th place.
3. **Sorting Functionality**:
   - Users should be able to sort by the `Title` or the `Calories` column.
   - Sorting can be in either ascending or descending order.
   - To sort, users will click on the respective column headers: `Title` or `Calories`.
      - Note: Some of this code is already started for you! In RecipeTable, check out the "handleSort" function and "sortOrder" state in RecipeTable.tsx for a good starting point.

**Note**: Please google anything you like! Pretend like your working your normal job. Just please refrain from using any generative AI (intentionally)

