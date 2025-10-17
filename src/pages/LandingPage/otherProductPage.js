import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { Container } from '@mui/material';

import { usePathname } from 'src/routes/hooks';

import { frontEndUrl } from 'src/server/api/http';
import MetaHead from 'src/layouts/Helmet/metaHead';
import { getallotherproductpublic } from 'src/server/api/otherProduct';

import OtherProduct from './Otherproduct';
import DraftProductPage from './draftProduct';

export default function OtherProductPage() {
  const dispatch = useDispatch();
  const params = useParams();
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;

  const { otherProductData } = useSelector((state) => ({
    otherProductData: state.otherProducts.alldatas,
  }));

  const formatedtitle = params?.title.replaceAll('-', ' ');

  useEffect(() => {
    if (formatedtitle) {
      const credentials = {
        title: formatedtitle,
        dispatch,
      };
      dispatch(getallotherproductpublic(credentials));
    }
  }, [dispatch, formatedtitle]);

  return (
    <Container
      maxWidth="xl"
      sx={{
        px: '0px !important',
      }}
    >
      <MetaHead
        title={formatedtitle}
        description=""
        keywords="
     "
        openGraph={{
          title: '',
          description: '',
        }}
        twitter={{
          title: '',
          description: '',
        }}
        canonical={canonicalUrl}
      />{' '}
      {otherProductData?._id && !otherProductData?.is_active ? (
        <DraftProductPage />
      ) : (
        <OtherProduct />
      )}
    </Container>
  );
}
