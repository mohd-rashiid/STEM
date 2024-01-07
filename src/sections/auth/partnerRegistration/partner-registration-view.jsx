import PropTypes from 'prop-types';

import Container from '@mui/material/Container';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { _jobs } from 'src/_mock';

import { useSettingsContext } from 'src/components/settings';

import PartnerRegistrationForm from './partner-registration-form';
import PartnerRegistrationSuccessDialog from './partner-success-dialog';

// ----------------------------------------------------------------------

export default function PartnerRegistrationView({ id }) {
  const settings = useSettingsContext();
  const router = useRouter();

  const currentJob = _jobs.find((job) => job.id === id);

  const openDialogBool = useBoolean();

  const openDialogFun = () => openDialogBool.onTrue();

  const closeDialogFun = () => {
    openDialogBool.onFalse();
    router.push(paths.auth.login);
  };

  return (
    // <Container >
    // sx={{ position: 'absolute' }}
    <>
      <PartnerRegistrationSuccessDialog open={openDialogBool.value} onClose={closeDialogFun} />
      <PartnerRegistrationForm
        // sx={{ position: 'relative', top: '5rem' }}
        currentJob={currentJob}
        openDialog={openDialogFun}
      />
    </>
    // </Container>
  );
}

PartnerRegistrationView.propTypes = {
  id: PropTypes.string,
};
