'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [5803],
  {
    35803: (e, t, i) => {
      i.r(t), i.d(t, { default: () => T });
      var n = i(88446),
        o = i(74600),
        l = i(68903),
        r = i(49633),
        a = i(96446),
        s = i(94496),
        d = i(79456),
        c = i(65381),
        x = i(99302),
        h = i(73216),
        m = i(65043),
        p = i(24858),
        u = i(12110),
        g = i(97334),
        j = i(79958),
        v = i(38246),
        A = i(59229),
        y = i(88887),
        b = i(88417),
        f = i(39243),
        k = i(31983),
        w = i(77105),
        D = i(55900),
        S = i(70579);
      function C(e) {
        let { name: t } = e;
        const i = (0, d.wA)(),
          n = (0, y.Q)('up', 'md'),
          { isMobile: l } = (0, D.Y0)(),
          r = (0, A.C)(!1),
          {
            loadingPartner: a,
            loadingSchool: c,
            loadingStudent: x,
            userDataPartner: h,
            userDataSchool: C,
            userDataAcademy: F,
            otpLoading: N,
          } = (0, d.d4)((e) => ({
            loadingPartner: e.partner.loading,
            loadingSchool: e.school.loading,
            loadingStudent: e.auth.otpLoading,
            userDataPartner: e.partner.userData,
            userDataSchool: e.school.userData,
            userDataAcademy: e.auth.userData,
            otpLoading: e.auth.loading,
          })),
          T = () => ('Partner' === t ? h : 'School' === t ? C : 'Academy' === t ? F : ''),
          [_, E] = (0, m.useState)(''),
          I = (0, m.useMemo)(() => ({ email: '' }), []),
          M = () => {
            r.onTrue();
          },
          P = (0, p.mN)({ defaultValues: null !== r && void 0 !== r && r.value ? { otp: '' } : I }),
          {
            handleSubmit: B,
            formState: { isSubmitting: L },
          } = P,
          z = B(async (e) => {
            var n, o;
            E(null === e || void 0 === e ? void 0 : e.email);
            const l = { state: e, handleOtpCode: M, dispatch: i },
              a = {
                state: {
                  otp: null === e || void 0 === e ? void 0 : e.otp,
                  userId: null === (n = T()) || void 0 === n ? void 0 : n.user,
                },
                handleOtpCode: M,
                dispatch: i,
                email: _,
              };
            null !== r && void 0 !== r && r.value && null !== (o = T()) && void 0 !== o && o.user
              ? i((0, k.bH)(a))
              : 'Partner' === t
                ? i((0, f.U9)(l))
                : 'School' === t
                  ? i((0, b.os)(l))
                  : 'Academy' === t && i((0, k.KG)(l));
          }),
          W = (0, S.jsxs)(u.A, {
            sx: { mb: 5, width: l ? 350 : 450 },
            children: [
              !n && (0, S.jsx)(j.A, { title: 'Details' }),
              (0, S.jsxs)(o.A, {
                spacing: 3,
                sx: { p: 3 },
                children: [
                  (0, S.jsx)(o.A, {
                    children: (0, S.jsx)(s.A, {
                      variant: 'subtitle1',
                      fontWeight: 900,
                      children: 'Verify your email',
                    }),
                  }),
                  (0, S.jsxs)(o.A, {
                    spacing: 1.5,
                    children: [
                      (0, S.jsx)(w.o3, {
                        name: 'email',
                        type: 'email',
                        placeholder: 'Email',
                        label: 'Email',
                        required: !0,
                        disabled: null === r || void 0 === r ? void 0 : r.value,
                      }),
                      null !== r && void 0 !== r && r.value
                        ? (0, S.jsxs)(s.A, {
                            variant: 'caption',
                            color: 'text.disabled',
                            display: 'flex',
                            gap: 0.5,
                            children: [
                              'Use a different email?',
                              ' ',
                              (0, S.jsx)(s.A, {
                                variant: 'caption',
                                color: 'black',
                                sx: { textDecoration: 'underline', cursor: 'pointer' },
                                onClick: () => r.onFalse(),
                                children: 'Change',
                              }),
                            ],
                          })
                        : (0, S.jsxs)(s.A, {
                            variant: 'caption',
                            color: 'text.disabled',
                            display: 'flex',
                            gap: 0.5,
                            children: [
                              'We\u2019ll send you a',
                              ' ',
                              (0, S.jsx)(s.A, {
                                variant: 'caption',
                                fontWeight: 700,
                                children: '4-digit code',
                              }),
                              ' ',
                              'to this mail',
                            ],
                          }),
                    ],
                  }),
                  (null === r || void 0 === r ? void 0 : r.value) &&
                    (0, S.jsxs)(o.A, {
                      spacing: 1.5,
                      children: [
                        (0, S.jsx)(s.A, {
                          variant: 'caption',
                          color: 'black',
                          children: 'Enter the 4-digit code that we\u2019ve sent to your email.',
                        }),
                        (0, S.jsx)(w.q9, { length: 4, name: 'otp' }),
                        (0, S.jsxs)(s.A, {
                          variant: 'caption',
                          color: 'text.disabled',
                          display: 'flex',
                          gap: 0.5,
                          children: [
                            "Didn't get your code? Resend",
                            null !== r && void 0 !== r && r.value && ('Partner' === t ? a : c)
                              ? (0, S.jsx)(g.A, { color: 'primary', size: 15 })
                              : (0, S.jsx)(s.A, {
                                  variant: 'caption',
                                  color: '#CF4C12',
                                  fontWeight: 800,
                                  sx: { cursor: 'pointer' },
                                  onClick: () => {
                                    const e = { state: { email: _ }, dispatch: i };
                                    'Partner' === t
                                      ? i((0, f.U9)(e))
                                      : 'School' === t
                                        ? i((0, b.os)(e))
                                        : 'Academy' === t && i((0, k.KG)(e));
                                  },
                                  children: 'Resend',
                                }),
                          ],
                        }),
                      ],
                    }),
                  (0, S.jsx)(v.A, {
                    type: 'submit',
                    variant: 'contained',
                    size: 'large',
                    fullWidth: !0,
                    loading:
                      L ||
                      (null !== r && void 0 !== r && r.value
                        ? N
                        : 'Partner' === t
                          ? a
                          : 'School' === t
                            ? c
                            : 'Academy' === t
                              ? x
                              : ''),
                    sx: {
                      backgroundColor: 'Academy' === t ? '#1A447B' : '#ED672B',
                      fontSize: n ? '16px' : '12px',
                      color: 'white',
                      '&:hover': { backgroundColor: 'Academy' === t ? '#1A447B' : '#ED672B' },
                    },
                    children: null !== r && void 0 !== r && r.value ? 'Verify email' : 'Send OTP',
                  }),
                ],
              }),
            ],
          });
        return (0, S.jsx)(w.Ay, { methods: P, onSubmit: z, children: W });
      }
      var F = i(98187),
        N = i(69885);
      function T(e) {
        let { children: t, image: i, name: m, text: p, route: u } = e;
        const { isMobile: g } = (0, D.Y0)(),
          { otpData: j } = (0, d.d4)((e) => {
            var t;
            return { otpData: null === (t = e.auth.otpData) || void 0 === t ? void 0 : t.response };
          }),
          v = '/academy-registration' === (0, h.zy)().pathname,
          A = (0, S.jsxs)(l.Ay, {
            container: !0,
            spacing: 2,
            alignItems: 'center',
            justifyContent: 'space-between',
            children: [
              (0, S.jsx)(l.Ay, {
                item: !0,
                children: v
                  ? (0, S.jsx)(F.A, { sx: { ml: 3 } })
                  : (0, S.jsx)(x.A, { color: 'light', sx: { zIndex: 9, m: { xs: 2, md: 5 } } }),
              }),
              (0, S.jsx)(l.Ay, {
                item: !0,
                sx: { m: { xs: 2, md: 5 } },
                children: (0, S.jsx)(n.A, {
                  href: u,
                  component: c.W,
                  children: (0, S.jsx)(r.A, {
                    sx: {
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '100px',
                      padding: '7px 25px',
                      color: 'white',
                    },
                    children: 'Log in',
                  }),
                }),
              }),
            ],
          }),
          y = (0, S.jsxs)(S.Fragment, {
            children: [
              (0, S.jsxs)(o.A, {
                spacing: 2,
                alignItems: 'center',
                justifyContent: g ? 'center' : 'flex-end',
                flexDirection: 'row',
                sx: { mt: 5, pr: g ? 0 : 8 },
                children: [
                  !g &&
                    (0, S.jsx)(a.A, {
                      sx: {
                        height: 140,
                        width: 5,
                        backgroundColor: '#FAA74A',
                        borderRadius: '50px',
                      },
                    }),
                  (0, S.jsxs)(o.A, {
                    children: [
                      (0, S.jsx)(s.A, {
                        variant: 'h4',
                        sx: { color: 'white' },
                        children:
                          'Academy' === m
                            ? (0, S.jsxs)(S.Fragment, {
                                children: [
                                  'Create your',
                                  ' ',
                                  (0, S.jsx)(a.A, {
                                    component: 'span',
                                    sx: { color: 'orange' },
                                    children: 'STEM Academy',
                                  }),
                                  ' ',
                                  'account',
                                ],
                              })
                            : `Register as a ${m}`,
                      }),
                      (0, S.jsx)(s.A, {
                        variant: 'caption',
                        sx: {
                          fontSize: '15px',
                          pt: 1,
                          px: g ? 1 : 0,
                          textAlign: 'justify',
                          width: g ? '300px' : '400px',
                        },
                        color: 'white',
                        children: p,
                      }),
                    ],
                  }),
                ],
              }),
              (0, S.jsx)(o.A, {
                direction: 'row',
                justifyContent: g ? 'center' : 'flex-end',
                mr: g ? 0 : 4,
                mt: 4,
                children: null !== j && void 0 !== j && j.token ? t : (0, S.jsx)(C, { name: m }),
              }),
            ],
          });
        return (0, S.jsxs)(o.A, {
          component: 'main',
          direction: 'column',
          sx: { position: 'relative' },
          children: [
            (0, S.jsxs)(o.A, {
              sx: {
                minHeight: '100vh',
                width: '100%',
                backgroundImage: `url(${i})`,
                backgroundSize: 'cover',
              },
              children: [A, y],
            }),
            (0, S.jsx)(N.A, {}),
          ],
        });
      }
    },
    69885: (e, t, i) => {
      i.d(t, { A: () => S });
      var n = i(35475),
        o = i(65043),
        l = i(79456),
        r = i(19252),
        a = i(68903),
        s = i(96446),
        d = i(94496),
        c = i(71062),
        x = i(30681),
        h = i(26353),
        m = i(36591),
        p = i(74600),
        u = i(63108),
        g = i(91542),
        j = i(35868),
        v = i(58571),
        A = i(57913),
        y = i(96028),
        b = i(22459),
        f = i(96997),
        k = i(55900),
        w = i(34174),
        D = i(70579);
      const S = () => {
        const { isMobile: e } = (0, k.Y0)(),
          t = (0, l.wA)(),
          { settingsDetails: i } = (0, l.d4)((e) => {
            var t;
            return {
              settingsDetails:
                null === (t = e.settings.settingsDetails) || void 0 === t ? void 0 : t.settings,
            };
          }),
          S = null === i || void 0 === i ? void 0 : i.social_links;
        (0, o.useEffect)(() => {
          t((0, u.MB)({ dispatch: t }));
        }, [t]);
        const C = [
            { itemName: 'Course', link: '/robotics-ai-course' },
            { itemName: 'STEM Aptitude Test', link: '/stem-exam' },
            { itemName: 'STEM & Tinkering LAB', link: '/robotics-atl-tinkering-lab' },
            { itemName: 'STEM Facilitator', link: '/robotics-trainer ' },
          ],
          F = [
            { itemName: 'About Us', link: '/aboutUs' },
            { itemName: 'Contact Us', link: '/contactUs' },
            { itemName: 'Terms & Conditions', link: '/terms&condition' },
            { itemName: 'Privacy & Policy', link: '/privacy&policy' },
          ];
        return (0, D.jsx)(D.Fragment, {
          children: e
            ? (0, D.jsxs)(D.Fragment, {
                children: [' ', (0, D.jsx)(w.A, { company: C, quick: F }), ' '],
              })
            : (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)('footer', {
                    style: {
                      backgroundColor: '#1A1A1A',
                      padding: '20px 0',
                      color: '#FFF',
                      border: '1px solid #212121',
                    },
                    children: (0, D.jsx)(r.A, {
                      maxWidth: 'xl',
                      children: (0, D.jsxs)(a.Ay, {
                        container: !0,
                        spacing: 3,
                        children: [
                          (0, D.jsx)(a.Ay, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, D.jsx)(a.Ay, {
                              item: !0,
                              className: '',
                              children: (0, D.jsxs)(s.A, {
                                width: 200,
                                children: [
                                  (0, D.jsx)('img', {
                                    className: 'footerlogo',
                                    src: '/assets/logo-black.png',
                                    alt: 'Logo',
                                    style: {
                                      height: '80px',
                                      width: '300px',
                                      objectFit: 'contain',
                                      marginLeft: -13,
                                    },
                                  }),
                                  (0, D.jsxs)('ul', {
                                    style: { paddingLeft: '0px' },
                                    children: [
                                      (0, D.jsx)('br', {}),
                                      (0, D.jsxs)(d.A, {
                                        sx: { color: '#d9cbcb' },
                                        children: [
                                          (0, D.jsx)('a', {
                                            style: { color: '#d9cbcb', textDecoration: 'none' },
                                            href: 'tel:9400 451 133',
                                            children: '+91 9400 451 133',
                                          }),
                                          (0, D.jsx)('br', {}),
                                          (0, D.jsx)('a', {
                                            target: '_blank',
                                            href: 'mailto:contact@stem-xpert.com',
                                            style: { color: '#d9cbcb', textDecoration: 'none' },
                                            rel: 'noreferrer',
                                            children: 'contact@stem-xpert.com',
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          }),
                          (0, D.jsx)(a.Ay, {
                            item: !0,
                            xs: 12,
                            md: 2,
                            children: (0, D.jsx)('ul', {
                              style: {
                                listStyleType: 'none',
                                padding: 0,
                                lineHeight: '30px',
                                margin: 0,
                              },
                              children: (0, D.jsxs)(c.A, {
                                dense: !0,
                                sx: { fontSize: 18, fontWeight: 600 },
                                children: [
                                  (0, D.jsx)(d.A, {
                                    sx: {
                                      color: '#FFF',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'flex-start',
                                      paddingBottom: '25px',
                                      marginLeft: 2,
                                    },
                                    children: 'Company',
                                  }),
                                  null === C || void 0 === C
                                    ? void 0
                                    : C.map((e, t) =>
                                        (0, D.jsx)(
                                          n.N_,
                                          {
                                            style: { textDecoration: 'none' },
                                            to: null === e || void 0 === e ? void 0 : e.link,
                                            children: (0, D.jsx)(x.Ay, {
                                              sx: {
                                                display: 'flex',
                                                alignItems: 'flex-start',
                                                justifyContent: 'flex-start',
                                                paddingBottom: '13px',
                                              },
                                              children: (0, D.jsx)(h.A, {
                                                className: 'footer-item',
                                                sx: { color: '#d9cbcb' },
                                                primary:
                                                  null === e || void 0 === e ? void 0 : e.itemName,
                                              }),
                                            }),
                                          },
                                          t
                                        )
                                      ),
                                ],
                              }),
                            }),
                          }),
                          (0, D.jsx)(a.Ay, {
                            item: !0,
                            xs: 12,
                            md: 2,
                            children: (0, D.jsx)('ul', {
                              style: {
                                listStyleType: 'none',
                                padding: 0,
                                lineHeight: '30px',
                                margin: 0,
                              },
                              children: (0, D.jsxs)(c.A, {
                                dense: !0,
                                sx: { fontSize: 18, fontWeight: 600 },
                                children: [
                                  (0, D.jsx)(d.A, {
                                    sx: {
                                      color: '#FFF',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'flex-start',
                                      paddingBottom: '25px',
                                      marginLeft: 2,
                                    },
                                    children: 'Quick Links',
                                  }),
                                  null === F || void 0 === F
                                    ? void 0
                                    : F.map((e, t) =>
                                        (0, D.jsx)(
                                          n.N_,
                                          {
                                            style: { textDecoration: 'none' },
                                            to: null === e || void 0 === e ? void 0 : e.link,
                                            children: (0, D.jsx)(x.Ay, {
                                              sx: {
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                paddingBottom: '13px',
                                              },
                                              children: (0, D.jsx)(h.A, {
                                                className: 'footer-item',
                                                sx: { color: '#d9cbcb' },
                                                primary:
                                                  null === e || void 0 === e ? void 0 : e.itemName,
                                              }),
                                            }),
                                          },
                                          t
                                        )
                                      ),
                                ],
                              }),
                            }),
                          }),
                          (0, D.jsxs)(a.Ay, {
                            item: !0,
                            xs: 12,
                            md: 2,
                            children: [
                              (0, D.jsx)(d.A, {
                                sx: {
                                  marginTop: 1,
                                  color: '#FFF',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'flex-start',
                                  paddingBottom: '30px',
                                },
                                children: 'Follow Us!',
                              }),
                              (0, D.jsxs)(s.A, {
                                columnGap: 1.7,
                                rowGap: 2,
                                display: 'grid',
                                gridTemplateColumns: {
                                  xs: 'repeat(4, 1fr)',
                                  sm: 'repeat(4, 1fr)',
                                  md: 'repeat(4, 1fr)',
                                  lg: 'repeat(5, 1fr)',
                                },
                                children: [
                                  (null === S || void 0 === S ? void 0 : S.whatsapp_chanel) &&
                                    (0, D.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.whatsapp_chanel,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, D.jsx)(m.A, {
                                        component: 'img',
                                        src: v,
                                        alt: 'whatsapp',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.instagram) &&
                                    (0, D.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.instagram,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, D.jsx)(m.A, {
                                        component: 'img',
                                        src: f,
                                        alt: 'instagram',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.facebook) &&
                                    (0, D.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.facebook,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, D.jsx)(m.A, {
                                        component: 'img',
                                        src: A,
                                        alt: 'facebook',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.youtube) &&
                                    (0, D.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.youtube,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, D.jsx)(m.A, {
                                        component: 'img',
                                        src: g,
                                        alt: 'youtube',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.telegram) &&
                                    (0, D.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.telegram,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, D.jsx)(m.A, {
                                        component: 'img',
                                        src: y,
                                        alt: 'telegram',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.x) &&
                                    (0, D.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.x,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, D.jsx)(m.A, {
                                        component: 'img',
                                        src: j,
                                        alt: 'x',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.linkedIn) &&
                                    (0, D.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.linkedIn,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, D.jsx)(m.A, {
                                        component: 'img',
                                        src: b,
                                        alt: 'linkedin',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                  (0, D.jsx)(p.A, {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 2,
                    sx: { backgroundColor: '#1A1A1A' },
                    children: (0, D.jsxs)(d.A, {
                      className: 'footer-copyrights',
                      children: [
                        (0, D.jsxs)('span', {
                          style: { color: '#767676' },
                          children: ['\xa9 ', new Date().getFullYear()],
                        }),
                        (0, D.jsxs)('a', {
                          href: 'https://www.STEM-xpert.com',
                          target: '_blank',
                          rel: 'noopener noreferrer',
                          style: {
                            color: '#A9A9A9',
                            textDecoration: 'none',
                            marginLeft: 4,
                            marginRight: 4,
                          },
                          children: [' ', 'www.STEM-xpert.com'],
                        }),
                        ' ',
                        (0, D.jsx)('span', {
                          style: { color: '#767676' },
                          children: 'All rights reserved. Powered by',
                        }),
                        ' ',
                        (0, D.jsxs)('a', {
                          href: 'https://STEM-xpert.com/',
                          style: { textDecoration: 'none', color: '#2B70F5' },
                          children: [' ', 'STEM-Xpert'],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
        });
      };
    },
  },
]);
//# sourceMappingURL=5803.81c8a9f0.chunk.js.map
