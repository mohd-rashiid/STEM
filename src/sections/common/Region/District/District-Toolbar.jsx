import PropTypes from 'prop-types';

import {  Grid, TextField } from '@mui/material';

;



export default function DistrictTableToolbar({
  searchValue,
  onSearch,
 
}) {
  
  const handleSearch = (value) => {
    onSearch(value);
  };


  return (
    <Grid container item spacing={2} p={2.5}>
      <Grid item md={3} sm={6}>
        <TextField
          sx={{
            width: '100%',
          }}
          size="small"
          className="small-select"
          label="Search"
          value={searchValue}
          // onChange={(e) => onSearch(e.target.value)}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </Grid>
     
    </Grid>
  );
}

DistrictTableToolbar.propTypes = {
  searchValue: PropTypes.string,
  onSearch: PropTypes.func,

};
