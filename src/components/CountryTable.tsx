// Coding Challenge Implementation Requirements

// 1. Populate Table: Integrate the records returned from the `useCountries` hook to fill the table.
// -- td should contain a country.
// 2. Population Density Formatting: Calculate the population density for each country and display out to two decimal places.
// 3. Sorting Functionality:
//    - Users should be able to sort by the `Name (Common)` or the `Population` column.
//    - Sorting can be in either ascending or descending order.
//    - To sort, users will click on the respective column headers: `Name` or `Population`.
//       - Note: Some of this code is already started for you! In CountryTable, check out the "handleSort" function and "sortOrder" state in //CountryTable.tsx for a good starting point.

// Note: Please google anything you like! Pretend like your working your normal job. Just please refrain from using any generative AI (intentionally)

import React, { useEffect, useState } from "react";
import useCountries from "../hooks/useCountries";
import { Country } from "../types/Country";

type SortOrder = "asc" | "desc";
type SortField = "name" | "population";

const CountryTable: React.FC = () => {
  const { countries, loading } = useCountries();
  
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [sortedCountries, setSortedCountries] = useState<Country[]>([]);

  useEffect(() => {
  }, []);

  console.log("countries", countries);

  const handleSort = (field: SortField) => {
    // TODO: Implement sorting logic
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div id="recipe-table">
      <table>
        <thead>
          <tr>
            <th>Name (Official)</th>
            <th
              style={{ cursor: "pointer" }}
              onClick={() => handleSort("name")}
            >
              Name (Common)
              {sortField === "name" && (sortOrder === "asc" ? "🔺" : "🔻")}
            </th>
            <th>Flag</th>
            <th>Area</th>
            <th
              style={{ cursor: "pointer" }}
              onClick={() => handleSort("population")}
            >
              Population
              {sortField === "population" &&
                (sortOrder === "asc" ? "🔺" : "🔻")}
            </th>
            <th>Population Density</th>
          </tr>
        </thead>
        <tbody>

            <tr >
              <td>Anguilla</td>
              <td>Anguilla</td>
              <td>
                <img
                  src={"https://flagcdn.com/w320/ai.png"}
                  alt="Anguilla flag"
                  width={50}
                />
              </td>
              <td>91</td>
              <td>15,000</td>
              <td>TBD</td>
            </tr>

        </tbody>
      </table>
    </div>
  );
};

export default CountryTable;
