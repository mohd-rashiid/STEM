import PropTypes from 'prop-types';

import Container from '@mui/material/Container';

import { _jobs } from 'src/_mock';

import { useSettingsContext } from 'src/components/settings';

import PartnerRegistrationForm from './partner-registration-form';

// ----------------------------------------------------------------------

export default function PartnerRegistrationView({ id }) {
  const settings = useSettingsContext();

  const currentJob = _jobs.find((job) => job.id === id);

  return (
    <Container>
      <PartnerRegistrationForm currentJob={currentJob} />
    </Container>
  );
}

PartnerRegistrationView.propTypes = {
  id: PropTypes.string,
};
