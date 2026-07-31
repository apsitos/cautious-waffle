// Coding Challenge Implementation Requirements

// 1. Populate Table: Integrate the records returned from the `useRecipes` hook to fill the table.
// 2. Calories Formatting: Round calories to the nearest 10th place.
// 3. Sorting Functionality:
//    - Users should be able to sort by the `Title` or the `Calories` column.
//    - Sorting can be in either ascending or descending order.
//    - To sort, users will click on the respective column headers: `Title` or `Calories`.
//       - Note: Some of this code is already started for you! In RecipeTable, check out the "handleSort" function and "sortOrder" state in RecipeTable.tsx for a good starting point.

// Note: Please google anything you like! Pretend like your working your normal job. Just please refrain from using any generative AI (intentionally)

import React, { useEffect, useState } from 'react'
import useRecipes from '../src/hooks/useRecipes'
import { Recipe } from './Recipe'
type SortOrder = 'asc' | 'desc'

const RecipeTable: React.FC = () => {
  const { recipes, loading, error } = useRecipes()
  const [sortField, setSortField] = useState<string | null>(null)
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [sortedRecipes, setSortedRecipes] = useState<Recipe[]>([])

  useEffect(() => {
    console.log('recipes:', recipes)
    setSortedRecipes(recipes)
  }, [])

  const handleSort = (field: string) => {
    setSortField(field)
    // TODO: Implement sorting logic

    setSortedRecipes(recipes.sort())
  }

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <div id='recipe-table'>
      <table>
        <thead>
          <tr>
            <th
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('title')}
            >
              Title
              {sortField === 'title' && (sortOrder === 'asc' ? '🔺' : '🔻')}
            </th>
            <th>Cuisine</th>
            <th>Course</th>
            <th
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('calories')}
            >
              Calories
              {sortField === 'calories' && (sortOrder === 'asc' ? '🔺' : '🔻')}
            </th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>California Roll Sushi Bowls</td>
            <td>Asian</td>
            <td>Main Course</td>
            <td>470</td>
            <td>
              <img
                src='https://plantoeat.s3.amazonaws.com/recipes/16687583/d99596b7acb8758e6d878ada11c36bd83c704cf4-original.jpg?1535321755'
                alt='California Roll Sushi Bowls'
                width={50}
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default RecipeTable
