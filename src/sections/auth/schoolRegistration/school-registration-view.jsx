import PropTypes from 'prop-types';

import Container from '@mui/material/Container';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { _jobs } from 'src/_mock';

import { useSettingsContext } from 'src/components/settings';

import SchoolRegistrationForm from './school-registration-form';
import SchoolRegistrationSuccessDialog from './school-success-dialog';

// ----------------------------------------------------------------------

export default function SchoolRegistrationView({ id }) {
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
    <Container>
      <SchoolRegistrationSuccessDialog open={openDialogBool.value} onClose={closeDialogFun} />
      <SchoolRegistrationForm currentJob={currentJob} openDialog={openDialogFun} />
    </Container>
  );
}

SchoolRegistrationView.propTypes = {
  id: PropTypes.string,
};
