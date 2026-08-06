# Country Table Instructions

## Overview
We’d like you to create a country table for us, using the data from the useCountries hook. Each record in this table should contain the following details of a specific country:
- Flags 
- Name
- Area
- Population

We’d like you to display each record in the scaffolding created for you. In addition, we would like you to calculate the population density of each country and round it to two decimal places. 
We would also like to be able to sort by name and population, both ascending and descending. 

## Resources

- **hooks/useCountries**: A custom hook that fetches the country records through an API call.
- **types/Country.ts**: Contains the type definition of the country records that are returned from the API.
- **components/CountryTable.tsx**: This component is responsible for rendering the table of countries. It utilizes the `useCountries` hook to fetch the country data and displays it.

## Coding Challenge Implementation Requirements

1. **Populate Table**: Integrate the records returned from the `useCountries` hook to fill the table.
2. **Population Density Calculation**: Calculate the population density of each country and display to the nearest whole number.
3. **Sorting Functionality**:
   - Users should be able to sort by the `Name (Common)` or the `Population` column.
   - Sorting can be in either ascending or descending order.
   - To sort, users will click on the respective column headers: `Name` or `Population`.
      - Note: Some of this code is already started for you! In RecipeTable, check out the "handleSort" function and "sortOrder" state in RecipeTable.tsx for a good starting point.

**Note**: Please google anything you like! Pretend like you're working your normal job. Just please refrain from using any generative AI (intentionally)

