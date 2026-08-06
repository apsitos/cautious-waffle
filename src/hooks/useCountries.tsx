import { useState, useEffect } from "react";
import { Country } from "../types/Country";
import countryData from "../../countries.json";

const useCountries = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setCountries(countryData);
    setLoading(false);
  }, []);

  return { countries, loading };
};

export default useCountries;
