import React from 'react';

import { Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import { useSettingsContext } from 'src/components/settings';

import BulkCertificates from './bulkCertificates';

function BulkCertificateList() {
  const settings = useSettingsContext();
  return (
    <>
      <MetaHelmet title="Bulk Certificate" />
      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <BulkCertificates />
      </Container>
    </>
  );
}

export default BulkCertificateList;
