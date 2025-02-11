import { useState } from 'react';
import PropTypes from 'prop-types';

import { Button } from '@mui/material';

const Bitrix24Form = ({ isFormVisible, isMobile }) => {
  const [isLoading, setIsLoading] = useState(false);

  const loadBitrix24Form = () => {
    setIsLoading(true);
    isFormVisible.onTrue();

    const script = document.createElement('script');
    script.src = 'https://cdn.bitrix24.in/b19133179/crm/form/loader_431.js';
    script.async = true;
    script.setAttribute('data-b24-form', 'inline/431/ks2wv1');
    script.setAttribute('data-skip-moving', 'true');

    script.onload = () => {
      setIsLoading(false);
    };

    document.body.appendChild(script);
  };


  // const closeForm = () => {
  //   isFormVisible.onFalse();
  // };

  useEffect(() => {
    const handleClickOutside = (event) => {
      const formElement = document.querySelector('.b24-form');
      if (formElement) {
        formElement.style.display = 'none';
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => document.removeEventListener('mousedown', handleClickOutside);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const addCloseButton = () => {
      const formElement = document.querySelector('.b24-form');
      if (formElement && !formElement.querySelector('.custom-close-btn')) {
        const closeButton = document.createElement('button');
        closeButton.innerText = 'X';
        closeButton.classList.add('custom-close-btn');
        closeButton.style.position = 'absolute';
        closeButton.style.top = '10px';
        closeButton.style.right = '10px';
        // closeButton.style.background = 'red';
        closeButton.style.color = 'red';
        closeButton.style.border = 'none';
        closeButton.style.cursor = 'pointer';
        closeButton.style.zIndex = '1000';
        closeButton.style.padding = '5px 10px';
        closeButton.style.fontSize = '16px';
        closeButton.style.borderRadius = '5px';

        // closeButton.onclick = closeForm;

        formElement.appendChild(closeButton);
      }
    };

    // Observe for form injection
    const observer = new MutationObserver(() => {
      addCloseButton();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFormVisible.value]);

  return (
    <div>
      <style>{`
  .b24-form .b24-form-wrapper {
    position: fixed;
    top: 50%;
    left: 50%;
    width: ${isMobile ? '300px' : '500px'};
    transform: translate(-50%, -50%);
    display: ${isFormVisible.value ? 'block' : 'none'};
    background: white;
    padding: 20px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    border-radius: 10px;
  }
`}</style>

      {/* Button to load the form */}
      <Button
        variant="contained"
        color="success"
        onClick={loadBitrix24Form}
        disabled={isLoading}
        size="large"
        sx={{
          px: 5,
          '&:hover': {
            backgroundColor: (theme) => theme.palette.success.main,
            boxShadow: 'none',
          },
        }}
      >
        {isLoading ? 'Loading...' : 'Contact Us'}
      </Button>
    </div>
  );
};

export default Bitrix24Form;

// import { useEffect } from 'react';

// const Bitrix24Form = () => {
//   useEffect(() => {
//     const container = document.createElement('div');
//     container.id = 'bitrix24-form-container';
//     document.body.appendChild(container);

//     const script = document.createElement('script');
//     script.src = 'https://cdn.bitrix24.in/b19133179/crm/form/loader_431.js';
//     script.async = true;
//     script.setAttribute('data-b24-form', 'inline/431/ks2wv1');
//     script.setAttribute('data-skip-moving', 'true');

//     // Force target using Bitrix24's internal API
//     script.onload = () => {
//       if (window.BX) {
//         window.BX.addCustomEvent('onCRMFormInitialize', (form) => {
//           const target = document.getElementById('bitrix24-form-container');
//           if (target) {
//             target.appendChild(form.getFormContainer());
//           }
//         });
//       }
//     };

//     document.body.appendChild(script);

//     return () => {
//       document.body.removeChild(script);
//       document.body.removeChild(container);
//     };
//   }, []);

//   return '';
// };

// export default Bitrix24Form;

Bitrix24Form.propTypes = {
  isFormVisible: PropTypes.any,
  isMobile: PropTypes.any,
};
