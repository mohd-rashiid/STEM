import axios from 'axios';
import PropTypes from 'prop-types';

export const UseDownloadPdf = async (pdfUrl, fileName) => {
  const url = pdfUrl;

  try {
    const response = await axios.get(url, {
      responseType: 'blob', // Important
    });
    // Create a URL for the blob
    const pdfBlob = new Blob([response.data], { type: 'application/pdf' });
    // Create a link element
    const link = document.createElement('a');
    // Set the download attribute with a file name
    link.href = window.URL.createObjectURL(pdfBlob);
    link.download = `${fileName}.pdf`;
    // Append the link to the body
    document.body.appendChild(link);
    // Programmatically click the link to trigger the download
    link.click();
    // Remove the link after triggering the download
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error downloading the PDF', error);
  }
};

UseDownloadPdf.propTypes = {
  pdfUrl: PropTypes.string,
  fileName: PropTypes.string,
};
