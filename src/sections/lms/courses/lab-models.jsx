// import React from 'react';
// import PropTypes from 'prop-types';

// import Box from '@mui/material/Box';
// import Paper from '@mui/material/Paper';
// import { Stack, Button, Typography } from '@mui/material';
// import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
// import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
// import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';

// import { useResponsive } from 'src/hooks/use-responsive';

// import { colors } from 'src/theme/colors';

// import TextMaxLine from 'src/components/text-max-line';
// import Carousel, { useCarousel } from 'src/components/carousel';

// // ----------------------------------------------------------------------

// function LabModels({
//   title,
//   subheader,
//   list,
//   selectedLabModel,
//   setSelectedLabModel,
//   sx,
//   ...other
// }) {
//   const isWeb = useResponsive('up', 'sm');
//   const isSmallScreen = useResponsive('down', 'sm');
//   const carousel = useCarousel({
//     slidesToShow: 1,
//     arrows: true,
//   });

//   const modifiedList = [
//     {
//       title: 'All',
//       _id: 1,
//     },
//     {
//       title: 'One',
//       _id: 2,
//     },
//     {
//       title: 'Two',
//       _id: 3,
//     },
//     {
//       title: 'Three',
//       _id: 4,
//     },
//     ...list,
//   ];

//   const itemsPerRow = isSmallScreen ? 2 : 4;

//   const rows = [];
//   for (let i = 0; i < modifiedList.length; i += itemsPerRow * 2) {
//     rows.push(modifiedList.slice(i, i + itemsPerRow * 2));
//   }

//   return (
//     <Box sx={{ py: 2, ...sx }} {...other} position="relative">
//       {!isWeb && (
//         <Stack direction="row" spacing={1} justifyContent="end" mb={2}>
//           <ArrowBackIcon onClick={carousel.onPrev} />
//           <ArrowForwardIcon onClick={carousel.onNext} />
//         </Stack>
//       )}
//       <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
//         {rows.map((row, rowIndex) => (
//           <Box key={rowIndex} sx={{ display: 'flex', flexDirection: 'column' }}>
//             <Stack direction="row" spacing={1} justifyContent="center">
//               {row.slice(0, itemsPerRow).map((item) => (
//                 <LabModelItem
//                   onClick={() =>
//                     setSelectedLabModel({
//                       title: item?.title,
//                       _id: item?._id,
//                     })
//                   }
//                   selectedLabModel={selectedLabModel}
//                   key={item._id}
//                   item={item}
//                 />
//               ))}
//             </Stack>
//             <Stack direction="row" spacing={1} justifyContent="center" mt={1}>
//               {row.slice(itemsPerRow, itemsPerRow * 2).map((item) => (
//                 <LabModelItem
//                   onClick={() =>
//                     setSelectedLabModel({
//                       title: item?.title,
//                       _id: item?._id,
//                     })
//                   }
//                   selectedLabModel={selectedLabModel}
//                   key={item._id}
//                   item={item}
//                 />
//               ))}
//             </Stack>
//           </Box>
//         ))}
//       </Carousel>
//       {isWeb && (
//         <Stack direction="row" justifyContent="end" mr={1} mt={2}>
//           <Box
//             sx={{
//               cursor: 'pointer',
//               position: 'absolute',
//               top: 30,
//               left: -35,
//               fontSize: 35,
//               borderRadius: '50%',
//               boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
//               padding: 1,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//             }}
//             onClick={carousel.onPrev}
//           >
//             <ArrowBackIosNewIcon sx={{ fontSize: 24 }} />
//           </Box>

//           <Box
//             sx={{
//               cursor: 'pointer',
//               position: 'absolute',
//               top: 30,
//               right: -13,
//               fontSize: 35,
//               borderRadius: '50%',
//               boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
//               padding: 1,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//             }}
//             onClick={carousel.onNext}
//           >
//             <ArrowForwardIosIcon sx={{ fontSize: 24 }} />
//           </Box>
//         </Stack>
//       )}
//     </Box>
//   );
// }

// LabModels.propTypes = {
//   selectedLabModel: PropTypes.object,
//   setSelectedLabModel: PropTypes.func,
//   list: PropTypes.array,
//   subheader: PropTypes.string,
//   sx: PropTypes.object,
//   title: PropTypes.string,
// };

// export default React.memo(LabModels);

// // ----------------------------------------------------------------------

// function LabModelItem({ item, selectedLabModel, onClick }) {
//   const check = selectedLabModel?._id === item?._id;
//   const mobile = useResponsive('down', 'md');

//   return (
//     <Paper
//       sx={{
//         width: 200, // Adjust the width as needed
//         mr: 2,
//         position: 'relative',
//       }}
//     >
//       <Button
//         fullWidth
//         variant={check ? 'contained' : 'outlined'}
//         size="large"
//         color={check ? 'info' : 'inherit'}
//         sx={{
//           px: mobile ? 0 : '',

//           height: 50, // Height adjustment for two lines of text
//           backgroundColor: check ? colors.stem_blue : colors.white,
//           color: check ? colors.white : colors.stem_blue,
//           fontWeight: 'bold', // Set the text to bold
//         }}
//         onClick={onClick}
//       >
//         <TextMaxLine variant="body2" line={1}>
//           <Typography sx={{ fontWeight: 'bold' }}>{item?.title}</Typography>
//         </TextMaxLine>
//       </Button>
//     </Paper>
//   );
// }

// LabModelItem.propTypes = {
//   selectedLabModel: PropTypes.object,
//   onClick: PropTypes.func,
//   item: PropTypes.object,
// };
