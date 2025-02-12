import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';

import { PhoneInput } from '../phone-input/phone-input';

// ----------------------------------------------------------------------

export function RHFPhoneInput({ name, helperText, setSelectedCode, ...other }) {
  const { control, setValue, watch } = useFormContext();
  const phoneValue = watch(name); // Get the current value from form state

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <PhoneInput
          {...field}
          value={phoneValue}
          onChange={(value) => {
            setValue(name, value);
            if (setSelectedCode) {
              setSelectedCode(value);
            }
          }}
          helperText={helperText}
          {...other}
        />
      )}
    />
  );
}

RHFPhoneInput.propTypes = {
  helperText: PropTypes.string,
  name: PropTypes.string,
  setSelectedCode: PropTypes.any,
};

