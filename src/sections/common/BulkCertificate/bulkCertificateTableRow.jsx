import { useState } from 'react';
import PropTypes from 'prop-types';

import { LoadingButton } from '@mui/lab';
import { Typography } from '@mui/material';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

import Label from 'src/components/label/label';
import { useSettingsContext } from 'src/components/settings';

export default function BulkCertificateTableRow({ row, selected }) {
  const settings = useSettingsContext();

  const { title, total_count, success_count, status, type, download_url } = row;

  const handleStatus = (value) => {
    switch (value) {
      case 'SUCCESS':
        return 'success';
      case 'PROCESSING':
        return 'info';
      case 'ERRORED':
        return 'error';
      default:
        return 'default';
    }
  };

  const handleType = (value) => {
    switch (value) {
      case 'exam':
        return {
          color: 'secondary',
          bg: settings?.themeMode === 'dark' ? '#493669' : '#C7A5FF',
        };
      case 'course':
        return {
          color: 'info',
          bg: settings?.themeMode === 'dark' ? '#5f88a3' : '#9CD7FF',
        };
      case 'other':
        return {
          color: 'default',
          bg: settings?.themeMode === 'dark' ? '#ffffff' : '#EBEBEB',
        };
      default:
        return {
          color: 'default',
          bg: settings?.themeMode === 'dark' ? '#ffffff' : '#EBEBEB',
        };
    }
  };

  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);

    try {
      const response = await fetch(download_url);

      if (!response.ok) {
        throw new Error('Failed to download file');
      }

      const blob = await response.blob();
      const link = document.createElement('a');

      link.href = window.URL.createObjectURL(blob);
      link.download = `${title}.zip`;
      link.click();
      window.URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Error during download:', error);
      alert('Failed to download the file.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <TableRow hover selected={selected}>
      <TableCell>
        <Typography variant="body2" sx={{ fontWeight: 'bold', textTransform: 'capitalize' }}>
          {title}
        </Typography>
      </TableCell>

      <TableCell>
        <Label
          variant="soft"
          color={handleType(type)?.color}
          sx={{
            borderRadius: '50px',
            px: '20px',
            backgroundColor: handleType(type)?.bg,
            height: 22,
          }}
        >
          {type}
        </Label>
      </TableCell>

      <TableCell>
        <Typography pl={5} variant="subtitle2">{`${success_count}/${total_count}`}</Typography>
      </TableCell>

      <TableCell>
        <Label
          variant="soft"
          color={handleStatus(status) || 'default'}
          sx={{ borderRadius: '6px', px: 1 }}
        >
          {status?.toLowerCase()}
        </Label>
      </TableCell>

      <TableCell>
        <LoadingButton
          disabled={status !== 'SUCCESS'}
          variant="outlined"
          onClick={handleDownload}
          loading={loading}
        >
          Download
        </LoadingButton>
      </TableCell>
    </TableRow>
  );
}

BulkCertificateTableRow.propTypes = {
  row: PropTypes.object,
  selected: PropTypes.bool,
};
