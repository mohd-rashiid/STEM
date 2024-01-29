import { useSelector } from "react-redux"

// eslint-disable-next-line consistent-return
export const CurrencySwitch = () => {
  const { settingsData } = useSelector(state => ({
    settingsData: state.settings.settings,
  }))

  const currency = settingsData?.settingses?.[0]?.defaultCurrencySymbol;

  if (currency) return currency
}
