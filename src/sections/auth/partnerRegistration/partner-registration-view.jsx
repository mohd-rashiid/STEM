import PropTypes from 'prop-types';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { _jobs } from 'src/_mock';

import PartnerRegistrationForm from './partner-registration-form';
import PartnerRegistrationSuccessDialog from './partner-success-dialog';

// ----------------------------------------------------------------------

export default function PartnerRegistrationView({ id }) {
  const router = useRouter();

  const currentJob = _jobs.find((job) => job.id === id);

  const openDialogBool = useBoolean();

  const openDialogFun = () => openDialogBool.onTrue();

  const closeDialogFun = () => {
    openDialogBool.onFalse();
    router.push(paths.public.admin_login);
  };

  return (
    <>
      <PartnerRegistrationSuccessDialog open={openDialogBool.value} onClose={closeDialogFun} />
      <PartnerRegistrationForm currentJob={currentJob} openDialog={openDialogFun} />
    </>
  );
}

PartnerRegistrationView.propTypes = {
  id: PropTypes.string,
};
