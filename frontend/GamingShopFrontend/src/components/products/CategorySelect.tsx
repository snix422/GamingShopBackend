import { MenuItem, Select } from "@mui/material";
import React from "react";
import type { LeagueType } from "../../types/League";

type CategorySelectProps = {
  selectedCategory: string;
  onChangeCategory: (category: string) => void;
  leagues: LeagueType[];
};

const CategorySelect: React.FC<CategorySelectProps> = ({
  selectedCategory,
  onChangeCategory,
  leagues,
}) => {
  return (
    <Select
      value={selectedCategory}
      label="Filtruj według ligi"
      onChange={(e) => onChangeCategory(e.target.value)}
      displayEmpty
      data-testid="select"
    >
      <MenuItem value="">
        <em>Filtruj według ligi</em>
      </MenuItem>
      {leagues.map((league) => (
        <MenuItem key={league.id} value={league.name}>
          {league.name}
        </MenuItem>
      ))}
    </Select>
  );
};

export default CategorySelect;
