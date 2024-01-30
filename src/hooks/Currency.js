import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"

import { getAllSettings } from 'src/server/api/settings';
// eslint-disable-next-line consistent-return
export const CurrencySwitch = () => {
  const { settingsData } = useSelector(state => ({
    settingsData: state.settings.settings,
  }))

  const dispatch = useDispatch();

  useEffect(() => {
    const credentials = {
      page: '',
      search: '',
      limit: '',
    };
    dispatch(getAllSettings(credentials));
  }, [dispatch]);
  const currency = settingsData?.settingses?.[0]?.defaultCurrencySymbol;

  if (currency) return currency
}
