import { useSelector } from 'react-redux';

export function useActivateSchool(defaultValue) {
  const { account } = useSelector((state) => ({
    account: state.auth.user,
  }));

  const isActive = account?.is_guest;

  return isActive;
}
