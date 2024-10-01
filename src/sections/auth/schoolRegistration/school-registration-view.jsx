import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { _jobs } from 'src/_mock';

import SchoolRegistrationForm from './school-registration-form';
import SchoolRegistrationSuccessDialog from './school-success-dialog';

// ----------------------------------------------------------------------

export default function SchoolRegistrationView({ id }) {
  const router = useRouter();

  const currentJob = _jobs.find((job) => job.id === id);

  const { otpData } = useSelector((state) => ({
    otpData: state.auth.otpData,
  }));


  const email = otpData?.email;
  const isNewUser = otpData?.response?.is_new_user;
  const openDialogBool = useBoolean();

  const openDialogFun = () => openDialogBool.onTrue();

  const closeDialogFun = () => {
    openDialogBool.onFalse();
    router.push(paths.public.admin_login);
  };

  return (
    <>
      <SchoolRegistrationSuccessDialog open={openDialogBool.value} onClose={closeDialogFun} />
      <SchoolRegistrationForm
        currentJob={currentJob}
        openDialog={openDialogFun}
        email={email}
        isNewUser={isNewUser}
      />
    </>
  );
}

SchoolRegistrationView.propTypes = {
  id: PropTypes.string,
};
